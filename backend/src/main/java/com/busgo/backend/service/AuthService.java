package com.busgo.backend.service;

import com.busgo.backend.dto.AuthDtos.*;
import com.busgo.backend.entity.OperatorProfile;
import com.busgo.backend.entity.User;
import com.busgo.backend.enums.Role;
import com.busgo.backend.enums.VerificationStatus;
import com.busgo.backend.exception.ConflictException;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.OperatorProfileRepository;
import com.busgo.backend.repository.UserRepository;
import com.busgo.backend.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final OperatorProfileRepository operatorRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            OperatorProfileRepository operatorRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.operatorRepository = operatorRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse registerTraveller(RegisterTravellerRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            throw new ConflictException("Email is already registered");
        }
        User user = new User();
        user.setFullName(req.fullName());
        user.setEmail(req.email().trim().toLowerCase());
        user.setMobile(req.mobile());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(Role.TRAVELLER);
        user = userRepository.save(user);

        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toUserResponse(user));
    }

    @Transactional
    public AuthResponse registerOperator(RegisterOperatorRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            throw new ConflictException("Email is already registered");
        }
        User user = new User();
        user.setFullName(req.fullName());
        user.setEmail(req.email().trim().toLowerCase());
        user.setMobile(req.mobile());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(Role.OPERATOR);
        user = userRepository.save(user);

        OperatorProfile profile = new OperatorProfile();
        profile.setUser(user);
        profile.setCompanyName(req.companyName());
        profile.setOwnerName(req.fullName());
        profile.setContactEmail(user.getEmail());
        profile.setContactPhone(req.mobile());
        profile.setAddress(req.address());
        profile.setLicenseNumber(req.licenseNumber());
        profile.setVerificationStatus(VerificationStatus.PENDING);
        operatorRepository.save(profile);

        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toUserResponse(user));
    }

    @Transactional
    public AuthResponse registerAdmin(RegisterAdminRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            throw new ConflictException("Email is already registered");
        }
        User user = new User();
        user.setFullName(req.fullName());
        user.setEmail(req.email().trim().toLowerCase());
        user.setMobile(req.mobile());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(Role.ADMIN);
        user = userRepository.save(user);

        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toUserResponse(user));
    }

    public AuthResponse login(LoginRequest req) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email().trim().toLowerCase(), req.password())
        );
        User user = userRepository.findByEmailIgnoreCase(req.email())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toUserResponse(user));
    }

    public UserResponse getProfile(String email) {
        User user = findByEmail(email);
        return toUserResponse(user);
    }

    @Transactional
    public UserResponse updateProfile(String email, UpdateProfileRequest req) {
        User user = findByEmail(email);
        user.setFullName(req.fullName());
        user.setMobile(req.mobile());
        return toUserResponse(userRepository.save(user));
    }

    public User findByEmail(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public UserResponse toUserResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getMobile(),
                user.getRole(),
                user.getStatus()
        );
    }
}
