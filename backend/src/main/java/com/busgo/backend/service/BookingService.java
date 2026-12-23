package com.busgo.backend.service;

import com.busgo.backend.dto.BookingDtos.*;
import com.busgo.backend.entity.Booking;
import com.busgo.backend.entity.BookingPassenger;
import com.busgo.backend.entity.Schedule;
import com.busgo.backend.entity.User;
import com.busgo.backend.enums.BookingStatus;
import com.busgo.backend.exception.BadRequestException;
import com.busgo.backend.exception.ConflictException;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.BookingRepository;
import com.busgo.backend.repository.ScheduleRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ScheduleRepository scheduleRepository;
    private final AuthService authService;
    private final TripService tripService;

    public BookingService(
            BookingRepository bookingRepository,
            ScheduleRepository scheduleRepository,
            AuthService authService,
            TripService tripService
    ) {
        this.bookingRepository = bookingRepository;
        this.scheduleRepository = scheduleRepository;
        this.authService = authService;
        this.tripService = tripService;
    }

    @Transactional
    public BookingResponse createBooking(String userEmail, CreateBookingRequest req) {
        User traveller = authService.findByEmail(userEmail);
        Schedule schedule = scheduleRepository.findById(req.scheduleId())
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));

        if (!schedule.isActive() || !schedule.getBus().isActive()) {
            throw new BadRequestException("This schedule is currently unavailable");
        }

        List<String> requestedSeats = req.passengers().stream()
                .map(p -> p.seatNumber().trim().toUpperCase())
                .toList();

        if (new HashSet<>(requestedSeats).size() != requestedSeats.size()) {
            throw new BadRequestException("Duplicate seat numbers in request");
        }

        Set<String> unavailable = new HashSet<>(tripService.getBookedSeats(schedule.getId(), req.journeyDate()));
        unavailable.addAll(TripService.parseCsv(schedule.getBus().getBlockedSeats()));

        for (String seat : requestedSeats) {
            if (unavailable.contains(seat)) {
                throw new ConflictException("Seat " + seat + " is already booked or blocked");
            }
        }

        Booking booking = new Booking();
        booking.setBookingCode("BG-" + ThreadLocalRandom.current().nextInt(100000, 999999));
        booking.setTraveller(traveller);
        booking.setSchedule(schedule);
        booking.setJourneyDate(req.journeyDate());
        booking.setSeatNumbers(String.join(", ", requestedSeats));
        booking.setTotalFare(schedule.getFare().multiply(BigDecimal.valueOf(requestedSeats.size())));
        booking.setStatus(BookingStatus.CONFIRMED);

        List<BookingPassenger> passengers = req.passengers().stream().map(p -> {
            BookingPassenger bp = new BookingPassenger();
            bp.setBooking(booking);
            bp.setFullName(p.fullName());
            bp.setAge(p.age());
            bp.setGender(p.gender());
            bp.setSeatNumber(p.seatNumber().trim().toUpperCase());
            return bp;
        }).toList();
        booking.setPassengers(passengers);

        return toResponse(bookingRepository.save(booking));
    }

    public List<BookingResponse> getMyBookings(String userEmail) {
        User traveller = authService.findByEmail(userEmail);
        return bookingRepository.findByTravellerIdOrderByCreatedAtDesc(traveller.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public BookingResponse getBookingById(String userEmail, Long bookingId) {
        User user = authService.findByEmail(userEmail);
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        if (!booking.getTraveller().getId().equals(user.getId())) {
            throw new AccessDeniedException("You can only view your own bookings");
        }
        return toResponse(booking);
    }

    @Transactional
    public BookingResponse cancelBooking(String userEmail, Long bookingId, CancelBookingRequest req) {
        User traveller = authService.findByEmail(userEmail);
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getTraveller().getId().equals(traveller.getId())) {
            throw new AccessDeniedException("You can only cancel your own bookings");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BadRequestException("Booking is already cancelled");
        }
        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new BadRequestException("Completed bookings cannot be cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        booking.setCancellationReason(req != null ? req.reason() : "Cancelled by traveller");
        return toResponse(bookingRepository.save(booking));
    }

    public BookingResponse toResponse(Booking b) {
        List<PassengerResponse> passengers = b.getPassengers().stream()
                .map(p -> new PassengerResponse(p.getFullName(), p.getAge(), p.getGender(), p.getSeatNumber()))
                .toList();

        return new BookingResponse(
                b.getId(),
                b.getBookingCode(),
                b.getTraveller().getFullName(),
                b.getSchedule().getBus().getOperator().getCompanyName(),
                b.getSchedule().getBus().getBusNumber(),
                b.getSchedule().getRoute().getSource() + " → " + b.getSchedule().getRoute().getDestination(),
                b.getJourneyDate(),
                b.getSchedule().getDepartureTime(),
                b.getSchedule().getArrivalTime(),
                b.getSeatNumbers(),
                b.getTotalFare(),
                b.getStatus(),
                b.getCancellationReason(),
                b.getCreatedAt(),
                passengers
        );
    }
}
