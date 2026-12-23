package com.busgo.backend.controller;

import com.busgo.backend.dto.AdminDtos.*;
import com.busgo.backend.dto.AuthDtos.UserResponse;
import com.busgo.backend.dto.BookingDtos.BookingResponse;
import com.busgo.backend.dto.OperatorDtos.BusResponse;
import com.busgo.backend.dto.OperatorDtos.OperatorProfileResponse;
import com.busgo.backend.dto.OperatorDtos.ScheduleResponse;
import com.busgo.backend.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/dashboard")
    public AdminDashboardResponse dashboard() {
        return adminService.getDashboard();
    }

    @GetMapping("/travellers")
    public List<UserResponse> travellers() {
        return adminService.getTravellers();
    }

    @PatchMapping("/travellers/{userId}/status")
    public UserResponse updateTravellerStatus(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateAccountStatusRequest req
    ) {
        return adminService.updateTravellerStatus(userId, req);
    }

    @GetMapping("/operators")
    public List<OperatorProfileResponse> operators() {
        return adminService.getOperators();
    }

    @PatchMapping("/operators/{operatorId}/verification")
    public OperatorProfileResponse updateOperatorVerification(
            @PathVariable Long operatorId,
            @Valid @RequestBody UpdateVerificationStatusRequest req
    ) {
        return adminService.updateOperatorVerification(operatorId, req);
    }

    @GetMapping("/buses")
    public List<BusResponse> buses() {
        return adminService.getAllBuses();
    }

    @GetMapping("/schedules")
    public List<ScheduleResponse> schedules() {
        return adminService.getAllSchedules();
    }

    @GetMapping("/bookings")
    public List<BookingResponse> bookings() {
        return adminService.getAllBookings();
    }
}
