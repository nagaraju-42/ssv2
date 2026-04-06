package com.pastrypoint.common;
import com.pastrypoint.admin.dto.AdminDashboardResponse;
import com.pastrypoint.common.response.ApiResponse;
import com.pastrypoint.common.service.DashboardService;
import com.pastrypoint.rider.dto.RiderDashboardResponse;
import com.pastrypoint.store.dto.OwnerDashboardResponse;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService svc;
    public DashboardController(DashboardService svc) { this.svc=svc; }
    @GetMapping("/admin") public ApiResponse<AdminDashboardResponse> admin() { return new ApiResponse<>(true,"Admin dashboard.",svc.getAdminDashboard()); }
    @GetMapping("/owner") public ApiResponse<OwnerDashboardResponse> owner(@RequestParam String storeSlug) { return new ApiResponse<>(true,"Owner dashboard.",svc.getOwnerDashboard(storeSlug)); }
    @GetMapping("/rider") public ApiResponse<RiderDashboardResponse> rider(@RequestParam Long riderId)     { return new ApiResponse<>(true,"Rider dashboard.",svc.getRiderDashboard(riderId)); }
}
