package com.pastrypoint.auth.controller;
import com.pastrypoint.auth.dto.*;
import com.pastrypoint.auth.service.AuthService;
import com.pastrypoint.common.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final AuthService svc;
    public AuthController(AuthService svc) { this.svc=svc; }
    @PostMapping("/login") public ApiResponse<LoginResponse> login(@Valid @RequestBody LoginRequest req) {
        return new ApiResponse<>(true,"Login successful.",svc.login(req));
    }
}
