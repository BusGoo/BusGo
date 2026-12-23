package com.busgo.backend.repository;

import com.busgo.backend.entity.Booking;
import com.busgo.backend.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    Optional<Booking> findByBookingCode(String bookingCode);
    List<Booking> findByTravellerIdOrderByCreatedAtDesc(Long travellerId);
    List<Booking> findByScheduleBusOperatorIdOrderByCreatedAtDesc(Long operatorId);
    List<Booking> findByScheduleIdAndJourneyDateAndStatusIn(Long scheduleId, LocalDate journeyDate, List<BookingStatus> statuses);
    long countByStatus(BookingStatus status);
}
