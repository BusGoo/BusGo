package com.busgo.backend;

import com.busgo.backend.dto.AuthDtos.LoginRequest;
import com.busgo.backend.dto.BookingDtos.CreateBookingRequest;
import com.busgo.backend.dto.BookingDtos.PassengerRequest;
import com.busgo.backend.entity.*;
import com.busgo.backend.enums.Role;
import com.busgo.backend.enums.VerificationStatus;
import com.busgo.backend.repository.*;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class BusGoApiIntegrationTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private UserRepository userRepo;
    @Autowired private OperatorProfileRepository operatorRepo;
    @Autowired private BusRepository busRepo;
    @Autowired private RouteRepository routeRepo;
    @Autowired private ScheduleRepository scheduleRepo;
    @Autowired private BookingRepository bookingRepo;
    @Autowired private PasswordEncoder passwordEncoder;

    private final ObjectMapper objectMapper = new ObjectMapper().findAndRegisterModules();
    private Long scheduleId;

    @BeforeEach
    void setupTestData() {
        bookingRepo.deleteAll();
        scheduleRepo.deleteAll();
        routeRepo.deleteAll();
        busRepo.deleteAll();
        operatorRepo.deleteAll();
        userRepo.deleteAll();

        User traveller = new User();
        traveller.setFullName("Maya Kapoor");
        traveller.setEmail("maya@example.com");
        traveller.setMobile("+91 98765 43210");
        traveller.setPasswordHash(passwordEncoder.encode("pass123"));
        traveller.setRole(Role.TRAVELLER);
        userRepo.save(traveller);

        User opUser = new User();
        opUser.setFullName("Arun Mehta");
        opUser.setEmail("arun@blueline.in");
        opUser.setPasswordHash(passwordEncoder.encode("pass123"));
        opUser.setRole(Role.OPERATOR);
        userRepo.save(opUser);

        OperatorProfile op = new OperatorProfile();
        op.setUser(opUser);
        op.setCompanyName("BlueLine Express");
        op.setOwnerName("Arun Mehta");
        op.setVerificationStatus(VerificationStatus.VERIFIED);
        operatorRepo.save(op);

        Bus bus = new Bus();
        bus.setOperator(op);
        bus.setBusNumber("KA 01 AB 2210");
        bus.setBusType("AC Sleeper");
        bus.setCapacity(24);
        bus.setAmenities("AC · Wi-Fi");
        busRepo.save(bus);

        Route route = new Route();
        route.setOperator(op);
        route.setSource("Bengaluru");
        route.setDestination("Chennai");
        routeRepo.save(route);

        Schedule schedule = new Schedule();
        schedule.setBus(bus);
        schedule.setRoute(route);
        schedule.setDepartureTime("07:30");
        schedule.setArrivalTime("13:15");
        schedule.setDuration("5h 45m");
        schedule.setOperatingDays("Daily");
        schedule.setFare(new BigDecimal("980.00"));
        scheduleId = scheduleRepo.save(schedule).getId();
    }

    @Test
    void searchTripsIsPublicAndReturnsTrips() throws Exception {
        mockMvc.perform(get("/api/trips/search")
                        .param("source", "Bengaluru")
                        .param("destination", "Chennai"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].operatorName").value("BlueLine Express"));
    }

    @Test
    void travellerCanBookAndPreventDoubleBookingAndCannotAccessAdmin() throws Exception {
        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new LoginRequest("maya@example.com", "pass123"))))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode loginJson = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        String token = loginJson.get("token").asText();

        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden());

        CreateBookingRequest bookingReq = new CreateBookingRequest(
                scheduleId,
                LocalDate.now().plusDays(5),
                List.of(new PassengerRequest("Maya Kapoor", 29, "Female", "B1"))
        );

        mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bookingReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("CONFIRMED"))
                .andExpect(jsonPath("$.seatNumbers").value("B1"));

        mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bookingReq)))
                .andExpect(status().isConflict());
    }
}
