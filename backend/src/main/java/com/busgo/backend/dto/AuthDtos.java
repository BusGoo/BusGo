package com.busgo.backend.dto;

import com.busgo.backend.enums.AccountStatus;
import com.busgo.backend.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public record RegisterTravellerRequest(
            @NotBlank String fullName,
            @NotBlank @Email String email,
            String mobile,
            @NotBlank @Size(min = 6) String password
    ) {}

    public record RegisterOperatorRequest(
            @NotBlank String fullName,
            @NotBlank @Email String email,
            String mobile,
            @NotBlank @Size(min = 6) String password,
            @NotBlank String companyName,
            String licenseNumber,
            String address
    ) {}

    public record RegisterAdminRequest(
            @NotBlank String fullName,
            @NotBlank @Email String email,
            String mobile,
            @NotBlank @Size(min = 6) String password
    ) {}

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {}

    public record UpdateProfileRequest(
            @NotBlank String fullName,
            String mobile
    ) {}

    public record UserResponse(
            Long id,
            String fullName,
            String email,
            String mobile,
            Role role,
            AccountStatus status
    ) {}

    public record AuthResponse(
            String token,
            UserResponse user
    ) {}
}
