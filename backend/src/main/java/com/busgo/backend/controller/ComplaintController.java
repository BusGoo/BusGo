package com.busgo.backend.controller;

import com.busgo.backend.dto.ComplaintDtos.*;
import com.busgo.backend.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComplaintResponse submit(Authentication auth, @Valid @RequestBody CreateComplaintRequest req) {
        return complaintService.submitComplaint(auth.getName(), req);
    }

    @GetMapping("/my")
    public List<ComplaintResponse> myComplaints(Authentication auth) {
        return complaintService.getMyComplaints(auth.getName());
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<ComplaintResponse> allComplaints() {
        return complaintService.getAllComplaints();
    }

    @PatchMapping("/{id}/resolve")
    @PreAuthorize("hasRole('ADMIN')")
    public ComplaintResponse resolve(@PathVariable Long id, @Valid @RequestBody ResolveComplaintRequest req) {
        return complaintService.resolveComplaint(id, req);
    }
}
