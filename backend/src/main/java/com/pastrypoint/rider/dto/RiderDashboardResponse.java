package com.pastrypoint.rider.dto;
import com.pastrypoint.order.dto.OrderResponse;
import com.pastrypoint.user.dto.UserSummaryResponse;
import java.util.List;
public record RiderDashboardResponse(UserSummaryResponse rider,long assignedOrders,long activeOrders,long completedOrders,List<OrderResponse> deliveries) {}
