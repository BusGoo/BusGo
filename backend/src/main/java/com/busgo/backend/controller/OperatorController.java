package com.busgo.backend.controller;

import com.busgo.backend.dto.BookingDtos.BookingResponse;
import com.busgo.backend.dto.OperatorDtos.*;
import com.busgo.backend.service.OperatorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/operator")
public class OperatorController {

    private final OperatorService operatorService;

    public OperatorController(OperatorService operatorService) {
        this.operatorService = operatorService;
    }

    @GetMapping("/dashboard")
    public OperatorDashboardResponse dashboard(Authentication auth) {
        return operatorService.getDashboard(auth.getName());
    }

    @GetMapping("/profile")
    public OperatorProfileResponse profile(Authentication auth) {
        return operatorService.getProfile(auth.getName());
    }

    @PutMapping("/profile")
    public OperatorProfileResponse updateProfile(
            Authentication auth,
            @Valid @RequestBody UpdateOperatorProfileRequest req
    ) {
        return operatorService.updateProfile(auth.getName(), req);
    }

    @GetMapping("/buses")
    public List<BusResponse> buses(Authentication auth) {
        return operatorService.getBuses(auth.getName());
    }

    @PostMapping("/buses")
    @ResponseStatus(HttpStatus.CREATED)
    public BusResponse createBus(Authentication auth, @Valid @RequestBody BusRequest req) {
        return operatorService.createBus(auth.getName(), req);
    }

    @PutMapping("/buses/{busId}/blocked-seats")
    public BusResponse updateBlockedSeats(
            Authentication auth,
            @PathVariable Long busId,
            @Valid @RequestBody UpdateBlockedSeatsRequest req
    ) {
        return operatorService.updateBlockedSeats(auth.getName(), busId, req);
    }

    @GetMapping("/routes")
    public List<RouteResponse> routes(Authentication auth) {
        return operatorService.getRoutes(auth.getName());
    }

    @PostMapping("/routes")
    @ResponseStatus(HttpStatus.CREATED)
    public RouteResponse createRoute(Authentication auth, @Valid @RequestBody RouteRequest req) {
        return operatorService.createRoute(auth.getName(), req);
    }

    @GetMapping("/schedules")
    public List<ScheduleResponse> schedules(Authentication auth) {
        return operatorService.getSchedules(auth.getName());
    }

    @PostMapping("/schedules")
    @ResponseStatus(HttpStatus.CREATED)
    public ScheduleResponse createSchedule(Authentication auth, @Valid @RequestBody ScheduleRequest req) {
        return operatorService.createSchedule(auth.getName(), req);
    }

    @PatchMapping("/schedules/{scheduleId}/status")
    public ScheduleResponse toggleSchedule(
            Authentication auth,
            @PathVariable Long scheduleId,
            @RequestParam boolean active
    ) {
        return operatorService.toggleScheduleStatus(auth.getName(), scheduleId, active);
    }

    @GetMapping("/bookings")
    public List<BookingResponse> bookings(Authentication auth) {
        return operatorService.getBookings(auth.getName());
    }
}
