package com.pastrypoint.admin.dto;
import com.pastrypoint.order.dto.OrderResponse;
import com.pastrypoint.user.dto.UserSummaryResponse;
import java.util.List;
public record AdminDashboardResponse(long totalStores,long totalProducts,long totalOrders,long activeDeliveryOrders,List<UserSummaryResponse> demoAccounts,List<OrderResponse> recentOrders) {}
