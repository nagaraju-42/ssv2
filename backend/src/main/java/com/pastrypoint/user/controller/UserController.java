package com.pastrypoint.user.controller;
import com.pastrypoint.common.response.ApiResponse;
import com.pastrypoint.user.dto.UserSummaryResponse;
import com.pastrypoint.user.service.UserService;
import java.util.List;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/users")
public class UserController {
    private final UserService svc;
    public UserController(UserService svc) { this.svc = svc; }
    @GetMapping("/demo-accounts") public ApiResponse<List<UserSummaryResponse>> demo() { return new ApiResponse<>(true,"Demo accounts.",svc.getDemoAccounts()); }
    @GetMapping("/riders")        public ApiResponse<List<UserSummaryResponse>> riders(){ return new ApiResponse<>(true,"Riders.",svc.getRiders()); }
}
