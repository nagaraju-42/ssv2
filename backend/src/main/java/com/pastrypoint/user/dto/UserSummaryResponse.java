package com.pastrypoint.user.dto;
import com.pastrypoint.user.entity.UserRole;
public record UserSummaryResponse(Long id,String fullName,String email,String phoneNumber,UserRole role,String badgeLabel) {}
