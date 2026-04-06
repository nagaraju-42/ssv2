package com.pastrypoint.user.repository;
import com.pastrypoint.user.entity.*;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AppUserRepository extends JpaRepository<AppUser,Long> {
    Optional<AppUser> findByEmailIgnoreCase(String email);
    List<AppUser> findAllByRoleOrderByFullNameAsc(UserRole role);
}
