package com.busgo.backend.dto;

import com.busgo.backend.enums.VerificationStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.List;

public class OperatorDtos {

    public record OperatorProfileResponse(
            Long id,
            String companyName,
            String ownerName,
            String contactEmail,
            String contactPhone,
            String address,
            String licenseNumber,
            VerificationStatus verificationStatus
    ) {}

    public record UpdateOperatorProfileRequest(
            @NotBlank String companyName,
            @NotBlank String ownerName,
            String contactEmail,
            String contactPhone,
            String address,
            String licenseNumber
    ) {}

    public record BusRequest(
            @NotBlank String busNumber,
            @NotBlank String busType,
            @Min(4) int capacity,
            String amenities,
            String blockedSeats
    ) {}

    public record BusResponse(
            Long id,
            String busNumber,
            String busType,
            int capacity,
            String amenities,
            String blockedSeats,
            boolean active
    ) {}

    public record UpdateBlockedSeatsRequest(
            @NotNull List<String> blockedSeats
    ) {}

    public record RouteRequest(
            @NotBlank String source,
            @NotBlank String destination,
            String intermediateStops
    ) {}

    public record RouteResponse(
            Long id,
            String source,
            String destination,
            String intermediateStops,
            boolean active
    ) {}

    public record ScheduleRequest(
            @NotNull Long busId,
            @NotNull Long routeId,
            @NotBlank String departureTime,
            @NotBlank String arrivalTime,
            String duration,
            String operatingDays,
            @NotNull @Min(1) BigDecimal fare
    ) {}

    public record ScheduleResponse(
            Long id,
            Long busId,
            String busNumber,
            Long routeId,
            String routeLabel,
            String departureTime,
            String arrivalTime,
            String duration,
            String operatingDays,
            BigDecimal fare,
            boolean active
    ) {}

    public record OperatorDashboardResponse(
            long totalBuses,
            long totalRoutes,
            long totalSchedules,
            long totalBookings,
            BigDecimal totalRevenue
    ) {}
}
