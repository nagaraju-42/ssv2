package com.pastrypoint.auth.dto;
import com.pastrypoint.user.dto.UserSummaryResponse;
public record LoginResponse(UserSummaryResponse user, String welcomeMessage) {}
