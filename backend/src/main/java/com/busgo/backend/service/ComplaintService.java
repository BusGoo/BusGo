package com.busgo.backend.service;

import com.busgo.backend.dto.ComplaintDtos.*;
import com.busgo.backend.entity.Complaint;
import com.busgo.backend.entity.User;
import com.busgo.backend.exception.ResourceNotFoundException;
import com.busgo.backend.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepo;
    private final AuthService authService;

    public ComplaintService(ComplaintRepository complaintRepo, AuthService authService) {
        this.complaintRepo = complaintRepo;
        this.authService = authService;
    }

    @Transactional
    public ComplaintResponse submitComplaint(String email, CreateComplaintRequest req) {
        User user = authService.findByEmail(email);
        Complaint c = new Complaint();
        c.setComplaintCode("CP-" + ThreadLocalRandom.current().nextInt(1000, 9999));
        c.setSubmittedBy(user);
        c.setBookingCode(req.bookingCode());
        c.setTitle(req.title());
        c.setDescription(req.description());
        return toResponse(complaintRepo.save(c));
    }

    public List<ComplaintResponse> getMyComplaints(String email) {
        User user = authService.findByEmail(email);
        return complaintRepo.findBySubmittedByIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepo.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    }

    @Transactional
    public ComplaintResponse resolveComplaint(Long id, ResolveComplaintRequest req) {
        Complaint c = complaintRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));
        c.setStatus(req.status());
        c.setAdminResolution(req.adminResolution());
        return toResponse(complaintRepo.save(c));
    }

    private ComplaintResponse toResponse(Complaint c) {
        return new ComplaintResponse(
                c.getId(),
                c.getComplaintCode(),
                c.getSubmittedBy().getFullName(),
                c.getSubmittedBy().getRole(),
                c.getBookingCode(),
                c.getTitle(),
                c.getDescription(),
                c.getStatus(),
                c.getAdminResolution(),
                c.getCreatedAt()
        );
    }
}
