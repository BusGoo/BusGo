package com.busgo.backend.service;

import com.busgo.backend.dto.BookingDtos.BookingResponse;
import com.busgo.backend.dto.OperatorDtos.*;
import com.busgo.backend.entity.*;
import com.busgo.backend.enums.BookingStatus;
import com.busgo.backend.exception.ConflictException;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OperatorService {

    private final OperatorProfileRepository operatorRepo;
    private final BusRepository busRepo;
    private final RouteRepository routeRepo;
    private final ScheduleRepository scheduleRepo;
    private final BookingRepository bookingRepo;
    private final AuthService authService;
    private final BookingService bookingService;

    public OperatorService(
            OperatorProfileRepository operatorRepo,
            BusRepository busRepo,
            RouteRepository routeRepo,
            ScheduleRepository scheduleRepo,
            BookingRepository bookingRepo,
            AuthService authService,
            BookingService bookingService
    ) {
        this.operatorRepo = operatorRepo;
        this.busRepo = busRepo;
        this.routeRepo = routeRepo;
        this.scheduleRepo = scheduleRepo;
        this.bookingRepo = bookingRepo;
        this.authService = authService;
        this.bookingService = bookingService;
    }

    public OperatorDashboardResponse getDashboard(String email) {
        OperatorProfile op = getOperator(email);
        List<Booking> bookings = bookingRepo.findByScheduleBusOperatorIdOrderByCreatedAtDesc(op.getId());
        BigDecimal revenue = bookings.stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED || b.getStatus() == BookingStatus.COMPLETED)
                .map(Booking::getTotalFare)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new OperatorDashboardResponse(
                busRepo.findByOperatorId(op.getId()).size(),
                routeRepo.findByOperatorId(op.getId()).size(),
                scheduleRepo.findByBusOperatorId(op.getId()).size(),
                bookings.size(),
                revenue
        );
    }

    public OperatorProfileResponse getProfile(String email) {
        return toProfileResponse(getOperator(email));
    }

    @Transactional
    public OperatorProfileResponse updateProfile(String email, UpdateOperatorProfileRequest req) {
        OperatorProfile op = getOperator(email);
        op.setCompanyName(req.companyName());
        op.setOwnerName(req.ownerName());
        op.setContactEmail(req.contactEmail());
        op.setContactPhone(req.contactPhone());
        op.setAddress(req.address());
        op.setLicenseNumber(req.licenseNumber());
        return toProfileResponse(operatorRepo.save(op));
    }

    public List<BusResponse> getBuses(String email) {
        return busRepo.findByOperatorId(getOperator(email).getId()).stream().map(this::toBusResponse).toList();
    }

    @Transactional
    public BusResponse createBus(String email, BusRequest req) {
        if (busRepo.existsByBusNumberIgnoreCase(req.busNumber())) {
            throw new ConflictException("Bus number already exists");
        }
        OperatorProfile op = getOperator(email);
        Bus bus = new Bus();
        bus.setOperator(op);
        bus.setBusNumber(req.busNumber());
        bus.setBusType(req.busType());
        bus.setCapacity(req.capacity());
        bus.setAmenities(req.amenities());
        bus.setBlockedSeats(req.blockedSeats() != null ? req.blockedSeats() : "");
        return toBusResponse(busRepo.save(bus));
    }

    @Transactional
    public BusResponse updateBlockedSeats(String email, Long busId, UpdateBlockedSeatsRequest req) {
        OperatorProfile op = getOperator(email);
        Bus bus = busRepo.findById(busId).orElseThrow(() -> new ResourceNotFoundException("Bus not found"));
        if (!bus.getOperator().getId().equals(op.getId())) {
            throw new AccessDeniedException("Not your bus");
        }
        bus.setBlockedSeats(String.join(", ", req.blockedSeats()));
        return toBusResponse(busRepo.save(bus));
    }

    public List<RouteResponse> getRoutes(String email) {
        return routeRepo.findByOperatorId(getOperator(email).getId()).stream().map(this::toRouteResponse).toList();
    }

    @Transactional
    public RouteResponse createRoute(String email, RouteRequest req) {
        OperatorProfile op = getOperator(email);
        Route route = new Route();
        route.setOperator(op);
        route.setSource(req.source());
        route.setDestination(req.destination());
        route.setIntermediateStops(req.intermediateStops());
        return toRouteResponse(routeRepo.save(route));
    }

    public List<ScheduleResponse> getSchedules(String email) {
        return scheduleRepo.findByBusOperatorId(getOperator(email).getId()).stream().map(this::toScheduleResponse).toList();
    }

    @Transactional
    public ScheduleResponse createSchedule(String email, ScheduleRequest req) {
        OperatorProfile op = getOperator(email);
        Bus bus = busRepo.findById(req.busId()).orElseThrow(() -> new ResourceNotFoundException("Bus not found"));
        Route route = routeRepo.findById(req.routeId()).orElseThrow(() -> new ResourceNotFoundException("Route not found"));

        if (!bus.getOperator().getId().equals(op.getId()) || !route.getOperator().getId().equals(op.getId())) {
            throw new AccessDeniedException("Bus and route must belong to your operator account");
        }

        Schedule s = new Schedule();
        s.setBus(bus);
        s.setRoute(route);
        s.setDepartureTime(req.departureTime());
        s.setArrivalTime(req.arrivalTime());
        s.setDuration(req.duration());
        s.setOperatingDays(req.operatingDays());
        s.setFare(req.fare());
        return toScheduleResponse(scheduleRepo.save(s));
    }

    @Transactional
    public ScheduleResponse toggleScheduleStatus(String email, Long scheduleId, boolean active) {
        OperatorProfile op = getOperator(email);
        Schedule s = scheduleRepo.findById(scheduleId).orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));
        if (!s.getBus().getOperator().getId().equals(op.getId())) {
            throw new AccessDeniedException("Not your schedule");
        }
        s.setActive(active);
        return toScheduleResponse(scheduleRepo.save(s));
    }

    public List<BookingResponse> getBookings(String email) {
        OperatorProfile op = getOperator(email);
        return bookingRepo.findByScheduleBusOperatorIdOrderByCreatedAtDesc(op.getId())
                .stream()
                .map(bookingService::toResponse)
                .toList();
    }

    private OperatorProfile getOperator(String email) {
        User user = authService.findByEmail(email);
        return operatorRepo.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Operator profile not found"));
    }

    public OperatorProfileResponse toProfileResponse(OperatorProfile op) {
        return new OperatorProfileResponse(
                op.getId(), op.getCompanyName(), op.getOwnerName(),
                op.getContactEmail(), op.getContactPhone(), op.getAddress(),
                op.getLicenseNumber(), op.getVerificationStatus()
        );
    }

    public BusResponse toBusResponse(Bus b) {
        return new BusResponse(
                b.getId(), b.getBusNumber(), b.getBusType(),
                b.getCapacity(), b.getAmenities(), b.getBlockedSeats(), b.isActive()
        );
    }

    public RouteResponse toRouteResponse(Route r) {
        return new RouteResponse(r.getId(), r.getSource(), r.getDestination(), r.getIntermediateStops(), r.isActive());
    }

    public ScheduleResponse toScheduleResponse(Schedule s) {
        return new ScheduleResponse(
                s.getId(),
                s.getBus().getId(),
                s.getBus().getBusNumber(),
                s.getRoute().getId(),
                s.getRoute().getSource() + " → " + s.getRoute().getDestination(),
                s.getDepartureTime(),
                s.getArrivalTime(),
                s.getDuration(),
                s.getOperatingDays(),
                s.getFare(),
                s.isActive()
        );
    }
}
