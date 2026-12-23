package com.busgo.backend.dto;

import com.busgo.backend.enums.AccountStatus;
import com.busgo.backend.enums.VerificationStatus;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class AdminDtos {

    public record UpdateAccountStatusRequest(
            @NotNull AccountStatus status
    ) {}

    public record UpdateVerificationStatusRequest(
            @NotNull VerificationStatus verificationStatus
    ) {}

    public record AdminDashboardResponse(
            long totalTravellers,
            long totalOperators,
            long pendingOperators,
            long totalBuses,
            long totalBookings,
            long openComplaints,
            BigDecimal totalRevenue
    ) {}
}
