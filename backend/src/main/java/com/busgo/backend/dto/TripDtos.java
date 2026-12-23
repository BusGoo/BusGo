package com.busgo.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class TripDtos {

    public record TripSummaryResponse(
            Long scheduleId,
            String operatorName,
            String busNumber,
            String busType,
            String amenities,
            String source,
            String destination,
            String intermediateStops,
            String departureTime,
            String arrivalTime,
            String duration,
            String operatingDays,
            BigDecimal fare,
            int totalSeats,
            int availableSeats
    ) {}

    public record SeatMapResponse(
            Long scheduleId,
            LocalDate journeyDate,
            int totalSeats,
            List<String> bookedSeats,
            List<String> blockedSeats
    ) {}
}
