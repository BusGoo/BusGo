package com.busgo.backend.service;

import com.busgo.backend.dto.AdminDtos.*;
import com.busgo.backend.dto.AuthDtos.UserResponse;
import com.busgo.backend.dto.BookingDtos.BookingResponse;
import com.busgo.backend.dto.OperatorDtos.BusResponse;
import com.busgo.backend.dto.OperatorDtos.OperatorProfileResponse;
import com.busgo.backend.dto.OperatorDtos.ScheduleResponse;
import com.busgo.backend.entity.Booking;
import com.busgo.backend.entity.OperatorProfile;
import com.busgo.backend.entity.User;
import com.busgo.backend.enums.BookingStatus;
import com.busgo.backend.enums.ComplaintStatus;
import com.busgo.backend.enums.Role;
import com.busgo.backend.enums.VerificationStatus;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepo;
    private final OperatorProfileRepository operatorRepo;
    private final BusRepository busRepo;
    private final ScheduleRepository scheduleRepo;
    private final BookingRepository bookingRepo;
    private final ComplaintRepository complaintRepo;
    private final AuthService authService;
    private final OperatorService operatorService;
    private final BookingService bookingService;

    public AdminService(
            UserRepository userRepo,
            OperatorProfileRepository operatorRepo,
            BusRepository busRepo,
            ScheduleRepository scheduleRepo,
            BookingRepository bookingRepo,
            ComplaintRepository complaintRepo,
            AuthService authService,
            OperatorService operatorService,
            BookingService bookingService
    ) {
        this.userRepo = userRepo;
        this.operatorRepo = operatorRepo;
        this.busRepo = busRepo;
        this.scheduleRepo = scheduleRepo;
        this.bookingRepo = bookingRepo;
        this.complaintRepo = complaintRepo;
        this.authService = authService;
        this.operatorService = operatorService;
        this.bookingService = bookingService;
    }

    public AdminDashboardResponse getDashboard() {
        BigDecimal revenue = bookingRepo.findAll().stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED || b.getStatus() == BookingStatus.COMPLETED)
                .map(Booking::getTotalFare)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new AdminDashboardResponse(
                userRepo.countByRole(Role.TRAVELLER),
                operatorRepo.count(),
                operatorRepo.countByVerificationStatus(VerificationStatus.PENDING),
                busRepo.count(),
                bookingRepo.count(),
                complaintRepo.countByStatus(ComplaintStatus.OPEN),
                revenue
        );
    }

    public List<UserResponse> getTravellers() {
        return userRepo.findByRole(Role.TRAVELLER).stream().map(authService::toUserResponse).toList();
    }

    @Transactional
    public UserResponse updateTravellerStatus(Long userId, UpdateAccountStatusRequest req) {
        User user = userRepo.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setStatus(req.status());
        return authService.toUserResponse(userRepo.save(user));
    }

    public List<OperatorProfileResponse> getOperators() {
        return operatorRepo.findAll().stream().map(operatorService::toProfileResponse).toList();
    }

    @Transactional
    public OperatorProfileResponse updateOperatorVerification(Long operatorId, UpdateVerificationStatusRequest req) {
        OperatorProfile op = operatorRepo.findById(operatorId)
                .orElseThrow(() -> new ResourceNotFoundException("Operator not found"));
        op.setVerificationStatus(req.verificationStatus());
        return operatorService.toProfileResponse(operatorRepo.save(op));
    }

    public List<BusResponse> getAllBuses() {
        return busRepo.findAll().stream().map(operatorService::toBusResponse).toList();
    }

    public List<ScheduleResponse> getAllSchedules() {
        return scheduleRepo.findAll().stream().map(operatorService::toScheduleResponse).toList();
    }

    public List<BookingResponse> getAllBookings() {
        return bookingRepo.findAll().stream().map(bookingService::toResponse).toList();
    }
}
