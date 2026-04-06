package com.pastrypoint.order.dto;
import com.pastrypoint.order.entity.*;
import com.pastrypoint.payment.entity.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
public record OrderResponse(
    Long id,String orderCode,String storeName,String storeSlug,
    String customerName,String customerPhone,String customerEmail,
    String deliveryAddress,String deliveryInstructions,String notes,
    OrderType orderType,OrderSource orderSource,OrderStatus status,
    PaymentMethod paymentMethod,PaymentStatus paymentStatus,
    BigDecimal subtotal,BigDecimal deliveryFee,BigDecimal totalAmount,
    LocalDateTime placedAt,String riderName,List<OrderItemResponse> items) {}
