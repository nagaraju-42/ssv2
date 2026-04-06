package com.pastrypoint.order.dto;
import jakarta.validation.constraints.NotNull;
public record AssignRiderRequest(@NotNull Long riderId) {}
