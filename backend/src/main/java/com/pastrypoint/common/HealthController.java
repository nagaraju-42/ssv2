package com.pastrypoint.common;
import com.pastrypoint.common.response.ApiResponse;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/health")
public class HealthController {
    @GetMapping
    public ApiResponse<String> health() {
        return new ApiResponse<>(true, "Pastry Point is running.", "UP");
    }
}
