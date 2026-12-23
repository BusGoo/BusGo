package com.busgo.backend.controller;

import com.busgo.backend.dto.BookingDtos.BookingResponse;
import com.busgo.backend.dto.BookingDtos.CancelBookingRequest;
import com.busgo.backend.dto.BookingDtos.CreateBookingRequest;
import com.busgo.backend.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse create(Authentication auth, @Valid @RequestBody CreateBookingRequest req) {
        return bookingService.createBooking(auth.getName(), req);
    }

    @GetMapping("/my")
    public List<BookingResponse> myBookings(Authentication auth) {
        return bookingService.getMyBookings(auth.getName());
    }

    @GetMapping("/{id}")
    public BookingResponse getOne(Authentication auth, @PathVariable Long id) {
        return bookingService.getBookingById(auth.getName(), id);
    }

    @PostMapping("/{id}/cancel")
    public BookingResponse cancel(
            Authentication auth,
            @PathVariable Long id,
            @RequestBody(required = false) CancelBookingRequest req
    ) {
        return bookingService.cancelBooking(auth.getName(), id, req);
    }
}
