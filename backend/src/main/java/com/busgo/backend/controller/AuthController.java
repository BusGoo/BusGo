package com.busgo.backend.controller;

import com.busgo.backend.dto.AuthDtos.*;
import com.busgo.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register/traveller")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerTraveller(@Valid @RequestBody RegisterTravellerRequest req) {
        return authService.registerTraveller(req);
    }

    @PostMapping("/register/operator")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerOperator(@Valid @RequestBody RegisterOperatorRequest req) {
        return authService.registerOperator(req);
    }

    @PostMapping("/register/admin")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerAdmin(@Valid @RequestBody RegisterAdminRequest req) {
        return authService.registerAdmin(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }

    @GetMapping("/me")
    public UserResponse me(Authentication auth) {
        return authService.getProfile(auth.getName());
    }

    @PutMapping("/me")
    public UserResponse updateMe(Authentication auth, @Valid @RequestBody UpdateProfileRequest req) {
        return authService.updateProfile(auth.getName(), req);
    }
}
