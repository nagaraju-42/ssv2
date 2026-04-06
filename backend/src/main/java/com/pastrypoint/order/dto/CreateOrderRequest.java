package com.pastrypoint.order.dto;
import com.pastrypoint.order.entity.*;
import com.pastrypoint.payment.entity.PaymentMethod;
import jakarta.validation.*;
import jakarta.validation.constraints.*;
import java.util.List;
public record CreateOrderRequest(
    @NotNull Long storeId,
    @NotBlank String customerName,
    @NotBlank String customerPhone,
    String customerEmail,
    String deliveryAddress,
    String deliveryInstructions,
    String notes,
    @NotNull OrderType orderType,
    @NotNull OrderSource orderSource,
    @NotNull PaymentMethod paymentMethod,
    @NotEmpty List<@Valid OrderItemRequest> items) {}
