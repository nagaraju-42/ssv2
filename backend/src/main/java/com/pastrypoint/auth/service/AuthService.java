package com.pastrypoint.auth.service;
import com.pastrypoint.auth.dto.*;
import com.pastrypoint.user.entity.AppUser;
import com.pastrypoint.user.repository.AppUserRepository;
import com.pastrypoint.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class AuthService {
    private final AppUserRepository repo;
    private final UserService userSvc;
    public AuthService(AppUserRepository repo, UserService userSvc) { this.repo=repo; this.userSvc=userSvc; }

    public LoginResponse login(LoginRequest req) {
        AppUser user = repo.findByEmailIgnoreCase(req.email())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password."));
        if (!user.getPassword().equals(req.password()))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password.");
        return new LoginResponse(userSvc.toSummary(user), "Welcome back, " + user.getFullName() + ".");
    }
}
