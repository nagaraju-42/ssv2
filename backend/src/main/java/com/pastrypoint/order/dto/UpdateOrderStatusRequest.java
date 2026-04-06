package com.pastrypoint.order.dto;
import com.pastrypoint.order.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;
public record UpdateOrderStatusRequest(@NotNull OrderStatus status) {}
