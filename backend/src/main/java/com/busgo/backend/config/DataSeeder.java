package com.busgo.backend.config;

import com.busgo.backend.entity.*;
import com.busgo.backend.enums.*;
import com.busgo.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedDemoData(
            UserRepository userRepo,
            OperatorProfileRepository operatorRepo,
            BusRepository busRepo,
            RouteRepository routeRepo,
            ScheduleRepository scheduleRepo,
            BookingRepository bookingRepo,
            ComplaintRepository complaintRepo,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            if (userRepo.count() > 0) {
                return;
            }

            User admin = new User();
            admin.setFullName("Platform Admin");
            admin.setEmail("admin@busgo.in");
            admin.setMobile("+91 90000 00001");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepo.save(admin);

            User traveller = new User();
            traveller.setFullName("Maya Kapoor");
            traveller.setEmail("maya@example.com");
            traveller.setMobile("+91 98765 43210");
            traveller.setPasswordHash(passwordEncoder.encode("pass123"));
            traveller.setRole(Role.TRAVELLER);
            userRepo.save(traveller);

            User operatorUser = new User();
            operatorUser.setFullName("Arun Mehta");
            operatorUser.setEmail("arun@blueline.in");
            operatorUser.setMobile("+91 98111 22334");
            operatorUser.setPasswordHash(passwordEncoder.encode("pass123"));
            operatorUser.setRole(Role.OPERATOR);
            userRepo.save(operatorUser);

            OperatorProfile blueLine = new OperatorProfile();
            blueLine.setUser(operatorUser);
            blueLine.setCompanyName("BlueLine Express");
            blueLine.setOwnerName("Arun Mehta");
            blueLine.setContactEmail("arun@blueline.in");
            blueLine.setContactPhone("+91 98111 22334");
            blueLine.setAddress("Bengaluru, Karnataka");
            blueLine.setLicenseNumber("KA-OP-2024-001");
            blueLine.setVerificationStatus(VerificationStatus.VERIFIED);
            operatorRepo.save(blueLine);

            Bus bus1 = new Bus();
            bus1.setOperator(blueLine);
            bus1.setBusNumber("KA 01 AB 2210");
            bus1.setBusType("AC Sleeper");
            bus1.setCapacity(24);
            bus1.setAmenities("AC · Wi-Fi · Charging");
            bus1.setBlockedSeats("D1");
            busRepo.save(bus1);

            Bus bus2 = new Bus();
            bus2.setOperator(blueLine);
            bus2.setBusNumber("KA 05 MN 8834");
            bus2.setBusType("Volvo Multi-Axle");
            bus2.setCapacity(24);
            bus2.setAmenities("AC · Wi-Fi");
            busRepo.save(bus2);

            Route route1 = new Route();
            route1.setOperator(blueLine);
            route1.setSource("Bengaluru");
            route1.setDestination("Chennai");
            route1.setIntermediateStops("Krishnagiri · Vellore");
            routeRepo.save(route1);

            Route route2 = new Route();
            route2.setOperator(blueLine);
            route2.setSource("Bengaluru");
            route2.setDestination("Hyderabad");
            route2.setIntermediateStops("Kurnool");
            routeRepo.save(route2);

            Schedule s1 = new Schedule();
            s1.setBus(bus1);
            s1.setRoute(route1);
            s1.setDepartureTime("07:30");
            s1.setArrivalTime("13:15");
            s1.setDuration("5h 45m");
            s1.setOperatingDays("Daily");
            s1.setFare(new BigDecimal("980.00"));
            scheduleRepo.save(s1);

            Schedule s2 = new Schedule();
            s2.setBus(bus2);
            s2.setRoute(route2);
            s2.setDepartureTime("21:00");
            s2.setArrivalTime("06:30");
            s2.setDuration("9h 30m");
            s2.setOperatingDays("Mon · Wed · Fri");
            s2.setFare(new BigDecimal("1250.00"));
            scheduleRepo.save(s2);

            Booking booking = new Booking();
            booking.setBookingCode("BG-826401");
            booking.setTraveller(traveller);
            booking.setSchedule(s1);
            booking.setJourneyDate(LocalDate.now().plusDays(3));
            booking.setSeatNumbers("A3, A4");
            booking.setTotalFare(new BigDecimal("1960.00"));
            booking.setStatus(BookingStatus.CONFIRMED);

            BookingPassenger p1 = new BookingPassenger();
            p1.setBooking(booking);
            p1.setFullName("Maya Kapoor");
            p1.setAge(29);
            p1.setGender("Female");
            p1.setSeatNumber("A3");

            BookingPassenger p2 = new BookingPassenger();
            p2.setBooking(booking);
            p2.setFullName("Aarav Kapoor");
            p2.setAge(31);
            p2.setGender("Male");
            p2.setSeatNumber("A4");

            booking.setPassengers(List.of(p1, p2));
            bookingRepo.save(booking);

            Complaint complaint = new Complaint();
            complaint.setComplaintCode("CP-2041");
            complaint.setSubmittedBy(traveller);
            complaint.setBookingCode("BG-826401");
            complaint.setTitle("Boarding point unclear");
            complaint.setDescription("Need exact pickup landmark at Majestic.");
            complaint.setStatus(ComplaintStatus.OPEN);
            complaintRepo.save(complaint);
        };
    }
}
