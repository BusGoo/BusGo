package com.busgo.backend.service;

import com.busgo.backend.dto.TripDtos.SeatMapResponse;
import com.busgo.backend.dto.TripDtos.TripSummaryResponse;
import com.busgo.backend.entity.Booking;
import com.busgo.backend.entity.Schedule;
import com.busgo.backend.enums.BookingStatus;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.BookingRepository;
import com.busgo.backend.repository.ScheduleRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Service
public class TripService {

    private final ScheduleRepository scheduleRepository;
    private final BookingRepository bookingRepository;

    public TripService(ScheduleRepository scheduleRepository, BookingRepository bookingRepository) {
        this.scheduleRepository = scheduleRepository;
        this.bookingRepository = bookingRepository;
    }

    public List<TripSummaryResponse> searchTrips(String source, String destination, LocalDate date) {
        LocalDate journeyDate = date != null ? date : LocalDate.now();
        List<Schedule> schedules = scheduleRepository.searchActiveTrips(
                blankToNull(source),
                blankToNull(destination)
        );
        return schedules.stream().map(s -> {
            List<String> booked = getBookedSeats(s.getId(), journeyDate);
            List<String> blocked = parseCsv(s.getBus().getBlockedSeats());
            int total = s.getBus().getCapacity();
            int available = Math.max(0, total - booked.size() - blocked.size());
            return new TripSummaryResponse(
                    s.getId(),
                    s.getBus().getOperator().getCompanyName(),
                    s.getBus().getBusNumber(),
                    s.getBus().getBusType(),
                    s.getBus().getAmenities(),
                    s.getRoute().getSource(),
                    s.getRoute().getDestination(),
                    s.getRoute().getIntermediateStops(),
                    s.getDepartureTime(),
                    s.getArrivalTime(),
                    s.getDuration(),
                    s.getOperatingDays(),
                    s.getFare(),
                    total,
                    available
            );
        }).toList();
    }

    public SeatMapResponse getSeatMap(Long scheduleId, LocalDate date) {
        Schedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));
        LocalDate journeyDate = date != null ? date : LocalDate.now();
        return new SeatMapResponse(
                schedule.getId(),
                journeyDate,
                schedule.getBus().getCapacity(),
                getBookedSeats(schedule.getId(), journeyDate),
                parseCsv(schedule.getBus().getBlockedSeats())
        );
    }

    public List<String> getBookedSeats(Long scheduleId, LocalDate journeyDate) {
        List<Booking> activeBookings = bookingRepository.findByScheduleIdAndJourneyDateAndStatusIn(
                scheduleId,
                journeyDate,
                List.of(BookingStatus.CONFIRMED, BookingStatus.PENDING)
        );
        return activeBookings.stream()
                .flatMap(b -> parseCsv(b.getSeatNumbers()).stream())
                .distinct()
                .toList();
    }

    public static List<String> parseCsv(String csv) {
        if (csv == null || csv.isBlank()) {
            return List.of();
        }
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }

    private String blankToNull(String s) {
        return (s == null || s.isBlank()) ? null : s.trim();
    }
}
