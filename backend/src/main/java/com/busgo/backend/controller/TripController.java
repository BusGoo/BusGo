package com.busgo.backend.controller;

import com.busgo.backend.dto.TripDtos.SeatMapResponse;
import com.busgo.backend.dto.TripDtos.TripSummaryResponse;
import com.busgo.backend.service.TripService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    @GetMapping("/search")
    public List<TripSummaryResponse> search(
            @RequestParam(required = false) String source,
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return tripService.searchTrips(source, destination, date);
    }

    @GetMapping("/{scheduleId}/seats")
    public SeatMapResponse seatMap(
            @PathVariable Long scheduleId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return tripService.getSeatMap(scheduleId, date);
    }
}
