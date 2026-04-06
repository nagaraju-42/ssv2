package com.pastrypoint.order.service;
import com.pastrypoint.order.dto.*;
import com.pastrypoint.order.entity.*;
import com.pastrypoint.order.repository.*;
import com.pastrypoint.payment.entity.*;
import com.pastrypoint.product.entity.Product;
import com.pastrypoint.product.repository.ProductRepository;
import com.pastrypoint.store.entity.Store;
import com.pastrypoint.store.service.StoreService;
import com.pastrypoint.user.entity.*;
import com.pastrypoint.user.repository.AppUserRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.server.ResponseStatusException;

@Service
public class OrderService {
    private final BakeryOrderRepository orderRepo;
    private final OrderItemRepository itemRepo;
    private final ProductRepository productRepo;
    private final AppUserRepository userRepo;
    private final StoreService storeService;

    public OrderService(BakeryOrderRepository or, OrderItemRepository ir, ProductRepository pr, AppUserRepository ur, StoreService ss) {
        this.orderRepo=or; this.itemRepo=ir; this.productRepo=pr; this.userRepo=ur; this.storeService=ss;
    }

    @Transactional(readOnly=true)
    public List<OrderResponse> getOrders(String phone, String storeSlug, Long riderId) {
        if (StringUtils.hasText(phone))
            return orderRepo.findAllByCustomerPhoneOrderByPlacedAtDesc(phone).stream().map(this::toResponse).toList();
        if (StringUtils.hasText(storeSlug)) {
            Store store = storeService.getStoreEntity(storeSlug);
            return orderRepo.findAllByStoreOrderByPlacedAtDesc(store).stream().map(this::toResponse).toList();
        }
        if (riderId != null) {
            AppUser rider = getRider(riderId);
            return orderRepo.findAllByAssignedRiderOrderByPlacedAtDesc(rider).stream().map(this::toResponse).toList();
        }
        return orderRepo.findAllByOrderByPlacedAtDesc().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly=true)
    public OrderResponse getOrder(Long id) { return toResponse(getOrderEntity(id)); }

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest req) {
        Store store = storeService.getStoreEntity(req.storeId());
        List<OrderItem> builtItems = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;

        for (var ir : req.items()) {
            Product p = productRepo.findByIdAndStore(ir.productId(), store)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Product not found in this store."));
            if (!p.isAvailable())
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, p.getName() + " is not available.");
            BigDecimal line = p.getPrice().multiply(BigDecimal.valueOf(ir.quantity()));
            subtotal = subtotal.add(line);
            builtItems.add(OrderItem.builder().product(p).productName(p.getName())
                    .quantity(ir.quantity()).unitPrice(p.getPrice()).lineTotal(scale(line)).build());
        }

        validateRules(req, store, subtotal);

        BigDecimal deliveryFee = req.orderType() == OrderType.DELIVERY ? store.getDeliveryFee() : BigDecimal.ZERO;
        BigDecimal total = subtotal.add(deliveryFee);

        BakeryOrder order = BakeryOrder.builder()
                .orderCode(generateCode())
                .store(store)
                .customerName(req.customerName()).customerPhone(req.customerPhone()).customerEmail(req.customerEmail())
                .deliveryAddress(resolveAddress(req, store)).deliveryInstructions(req.deliveryInstructions()).notes(req.notes())
                .orderType(req.orderType()).orderSource(req.orderSource()).status(OrderStatus.PLACED)
                .paymentMethod(req.paymentMethod()).paymentStatus(resolvePaymentStatus(req.paymentMethod()))
                .subtotal(scale(subtotal)).deliveryFee(scale(deliveryFee)).totalAmount(scale(total))
                .placedAt(LocalDateTime.now()).build();

        BakeryOrder saved = orderRepo.save(order);
        builtItems.forEach(i -> i.setOrder(saved));
        itemRepo.saveAll(builtItems);
        return toResponse(saved);
    }

    @Transactional
    public OrderResponse updateStatus(Long id, UpdateOrderStatusRequest req) {
        BakeryOrder order = getOrderEntity(id);
        order.setStatus(req.status());
        if (req.status() == OrderStatus.DELIVERED && order.getPaymentMethod() != PaymentMethod.COD)
            order.setPaymentStatus(PaymentStatus.PAID);
        return toResponse(orderRepo.save(order));
    }

    @Transactional
    public OrderResponse assignRider(Long id, AssignRiderRequest req) {
        BakeryOrder order = getOrderEntity(id);
        AppUser rider = getRider(req.riderId());
        order.setAssignedRider(rider);
        if (order.getStatus() == OrderStatus.PLACED || order.getStatus() == OrderStatus.CONFIRMED)
            order.setStatus(OrderStatus.PREPARING);
        return toResponse(orderRepo.save(order));
    }

    public BakeryOrder getOrderEntity(Long id) {
        return orderRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Order not found."));
    }

    private AppUser getRider(Long id) {
        AppUser r = userRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Rider not found."));
        if (r.getRole() != UserRole.RIDER) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"User is not a rider.");
        return r;
    }

    private void validateRules(CreateOrderRequest req, Store store, BigDecimal subtotal) {
        if (req.orderType() == OrderType.DELIVERY) {
            if (!StringUtils.hasText(req.deliveryAddress()))
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Delivery address is required.");
            if (subtotal.compareTo(store.getMinimumOrder()) < 0)
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Minimum order for delivery is ₹"+store.getMinimumOrder()+".");
            if (req.paymentMethod() == PaymentMethod.COD)
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Delivery orders require UPI or Razorpay payment.");
        }
        if (!StringUtils.hasText(req.customerPhone()))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Customer phone is required.");
        if (req.orderSource() == OrderSource.KIOSK && req.orderType() == OrderType.DELIVERY)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Kiosk orders cannot be delivery orders.");
    }

    private String resolveAddress(CreateOrderRequest req, Store store) {
        return req.orderType() == OrderType.DELIVERY ? req.deliveryAddress() : store.getAddressText();
    }
    private PaymentStatus resolvePaymentStatus(PaymentMethod m) {
        return m == PaymentMethod.COD ? PaymentStatus.COD_PENDING : PaymentStatus.PAID;
    }
    private BigDecimal scale(BigDecimal v) { return v.setScale(2, RoundingMode.HALF_UP); }
    private String generateCode() {
        return "PP-" + LocalDateTime.now().getDayOfMonth() + ThreadLocalRandom.current().nextInt(1000,9999);
    }

    @Transactional(readOnly=true)
    public OrderResponse toResponse(BakeryOrder order) {
        List<OrderItemResponse> items = itemRepo.findAllByOrderOrderByIdAsc(order).stream()
                .map(i -> new OrderItemResponse(i.getProduct().getId(),i.getProductName(),i.getQuantity(),i.getUnitPrice(),i.getLineTotal()))
                .toList();
        return new OrderResponse(order.getId(),order.getOrderCode(),order.getStore().getName(),order.getStore().getSlug(),
                order.getCustomerName(),order.getCustomerPhone(),order.getCustomerEmail(),order.getDeliveryAddress(),
                order.getDeliveryInstructions(),order.getNotes(),order.getOrderType(),order.getOrderSource(),
                order.getStatus(),order.getPaymentMethod(),order.getPaymentStatus(),order.getSubtotal(),
                order.getDeliveryFee(),order.getTotalAmount(),order.getPlacedAt(),
                order.getAssignedRider()!=null ? order.getAssignedRider().getFullName() : null, items);
    }
}
