package com.pastrypoint.common.service;
import com.pastrypoint.admin.dto.AdminDashboardResponse;
import com.pastrypoint.order.dto.OrderResponse;
import com.pastrypoint.order.entity.*;
import com.pastrypoint.order.repository.BakeryOrderRepository;
import com.pastrypoint.order.service.OrderService;
import com.pastrypoint.product.repository.ProductRepository;
import com.pastrypoint.rider.dto.RiderDashboardResponse;
import com.pastrypoint.store.dto.*;
import com.pastrypoint.store.entity.Store;
import com.pastrypoint.store.repository.StoreRepository;
import com.pastrypoint.store.service.StoreService;
import com.pastrypoint.user.dto.UserSummaryResponse;
import com.pastrypoint.user.entity.*;
import com.pastrypoint.user.repository.AppUserRepository;
import com.pastrypoint.user.service.UserService;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DashboardService {
    private final StoreRepository storeRepo;
    private final ProductRepository productRepo;
    private final BakeryOrderRepository orderRepo;
    private final AppUserRepository userRepo;
    private final StoreService storeService;
    private final OrderService orderService;
    private final UserService userService;

    public DashboardService(StoreRepository sr, ProductRepository pr, BakeryOrderRepository or,
                            AppUserRepository ur, StoreService ss, OrderService os, UserService us) {
        storeRepo=sr; productRepo=pr; orderRepo=or; userRepo=ur; storeService=ss; orderService=os; userService=us;
    }

    @Transactional(readOnly=true)
    public AdminDashboardResponse getAdminDashboard() {
        List<OrderResponse> recent = orderRepo.findAllByOrderByPlacedAtDesc().stream().limit(8).map(orderService::toResponse).toList();
        long active = orderRepo.findAllByOrderByPlacedAtDesc().stream()
                .filter(o -> o.getOrderType()==OrderType.DELIVERY && o.getStatus()!=OrderStatus.DELIVERED && o.getStatus()!=OrderStatus.CANCELLED)
                .count();
        return new AdminDashboardResponse(storeRepo.count(),productRepo.count(),orderRepo.count(),active,userService.getDemoAccounts(),recent);
    }

    @Transactional(readOnly=true)
    public OwnerDashboardResponse getOwnerDashboard(String slug) {
        Store store = storeService.getStoreEntity(slug);
        List<BakeryOrder> all = orderRepo.findAllByStoreOrderByPlacedAtDesc(store);
        List<OrderResponse> active = all.stream()
                .filter(o -> o.getStatus()!=OrderStatus.DELIVERED && o.getStatus()!=OrderStatus.CANCELLED)
                .map(orderService::toResponse).toList();
        return new OwnerDashboardResponse(
                new StoreSummaryResponse(store.getId(),store.getSlug(),store.getName(),store.getSubtitle(),store.getDistanceLabel(),store.getEtaLabel(),store.getRating(),store.getDeliveryFee(),store.isOpen(),store.getAccentColor()),
                all.size(),
                countByStatus(all, OrderStatus.PLACED, OrderStatus.CONFIRMED),
                countByStatus(all, OrderStatus.PREPARING),
                countByStatus(all, OrderStatus.READY_FOR_PICKUP),
                countByStatus(all, OrderStatus.DELIVERED),
                userService.getRiders(), active);
    }

    @Transactional(readOnly=true)
    public RiderDashboardResponse getRiderDashboard(Long riderId) {
        AppUser rider = userRepo.findById(riderId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Rider not found."));
        if (rider.getRole() != UserRole.RIDER) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Not a rider.");
        List<OrderResponse> deliveries = orderRepo.findAllByAssignedRiderOrderByPlacedAtDesc(rider).stream().map(orderService::toResponse).toList();
        long activeCount    = deliveries.stream().filter(o -> o.status()!=OrderStatus.DELIVERED && o.status()!=OrderStatus.CANCELLED).count();
        long completedCount = deliveries.stream().filter(o -> o.status()==OrderStatus.DELIVERED).count();
        return new RiderDashboardResponse(userService.toSummary(rider),deliveries.size(),activeCount,completedCount,deliveries);
    }

    private long countByStatus(List<BakeryOrder> orders, OrderStatus... statuses) {
        List<OrderStatus> sl = List.of(statuses);
        return orders.stream().filter(o -> sl.contains(o.getStatus())).count();
    }
}
