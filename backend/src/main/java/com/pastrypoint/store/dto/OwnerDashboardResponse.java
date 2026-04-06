package com.pastrypoint.store.dto;
import com.pastrypoint.order.dto.OrderResponse;
import com.pastrypoint.user.dto.UserSummaryResponse;
import java.util.List;
public record OwnerDashboardResponse(StoreSummaryResponse store,long totalOrders,long placedOrders,long preparingOrders,long readyOrders,long deliveredOrders,List<UserSummaryResponse> riders,List<OrderResponse> activeOrders) {}
