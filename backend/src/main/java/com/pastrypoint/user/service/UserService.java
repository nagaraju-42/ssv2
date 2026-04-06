package com.pastrypoint.user.service;
import com.pastrypoint.user.dto.UserSummaryResponse;
import com.pastrypoint.user.entity.*;
import com.pastrypoint.user.repository.AppUserRepository;
import java.util.List;
import org.springframework.stereotype.Service;
@Service
public class UserService {
    private final AppUserRepository repo;
    public UserService(AppUserRepository repo) { this.repo = repo; }

    public List<UserSummaryResponse> getDemoAccounts() {
        return repo.findAll().stream().map(this::toSummary).toList();
    }
    public List<UserSummaryResponse> getRiders() {
        return repo.findAllByRoleOrderByFullNameAsc(UserRole.RIDER).stream().map(this::toSummary).toList();
    }
    public UserSummaryResponse toSummary(AppUser u) {
        return new UserSummaryResponse(u.getId(),u.getFullName(),u.getEmail(),u.getPhoneNumber(),u.getRole(),u.getBadgeLabel());
    }
}
