package com.pastrypoint.order.controller;
import com.pastrypoint.common.response.ApiResponse;
import com.pastrypoint.order.dto.*;
import com.pastrypoint.order.service.OrderService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/orders")
public class OrderController {
    private final OrderService svc;
    public OrderController(OrderService svc) { this.svc=svc; }

    @GetMapping  public ApiResponse<List<OrderResponse>> getOrders(
            @RequestParam(required=false) String phone,
            @RequestParam(required=false) String storeSlug,
            @RequestParam(required=false) Long riderId) {
        return new ApiResponse<>(true,"Orders.",svc.getOrders(phone,storeSlug,riderId));
    }
    @GetMapping("/{id}") public ApiResponse<OrderResponse> getOrder(@PathVariable Long id) {
        return new ApiResponse<>(true,"Order.",svc.getOrder(id));
    }
    @PostMapping public ApiResponse<OrderResponse> createOrder(@Valid @RequestBody CreateOrderRequest req) {
        return new ApiResponse<>(true,"Order created.",svc.createOrder(req));
    }
    @PatchMapping("/{id}/status") public ApiResponse<OrderResponse> updateStatus(
            @PathVariable Long id, @Valid @RequestBody UpdateOrderStatusRequest req) {
        return new ApiResponse<>(true,"Status updated.",svc.updateStatus(id,req));
    }
    @PatchMapping("/{id}/assign-rider") public ApiResponse<OrderResponse> assignRider(
            @PathVariable Long id, @Valid @RequestBody AssignRiderRequest req) {
        return new ApiResponse<>(true,"Rider assigned.",svc.assignRider(id,req));
    }
}
