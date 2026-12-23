package com.busgo.backend.dto;

import com.busgo.backend.enums.BookingStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public class BookingDtos {

    public record PassengerRequest(
            @NotBlank String fullName,
            @Min(1) int age,
            @NotBlank String gender,
            @NotBlank String seatNumber
    ) {}

    public record CreateBookingRequest(
            @NotNull Long scheduleId,
            @NotNull LocalDate journeyDate,
            @NotEmpty @Valid List<PassengerRequest> passengers
    ) {}

    public record CancelBookingRequest(
            String reason
    ) {}

    public record PassengerResponse(
            String fullName,
            int age,
            String gender,
            String seatNumber
    ) {}

    public record BookingResponse(
            Long id,
            String bookingCode,
            String travellerName,
            String operatorName,
            String busNumber,
            String route,
            LocalDate journeyDate,
            String departureTime,
            String arrivalTime,
            String seatNumbers,
            BigDecimal totalFare,
            BookingStatus status,
            String cancellationReason,
            Instant createdAt,
            List<PassengerResponse> passengers
    ) {}
}
