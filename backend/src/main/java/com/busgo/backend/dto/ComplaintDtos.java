package com.busgo.backend.dto;

import com.busgo.backend.enums.ComplaintStatus;
import com.busgo.backend.enums.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public class ComplaintDtos {

    public record CreateComplaintRequest(
            String bookingCode,
            @NotBlank String title,
            String description
    ) {}

    public record ResolveComplaintRequest(
            @NotNull ComplaintStatus status,
            String adminResolution
    ) {}

    public record ComplaintResponse(
            Long id,
            String complaintCode,
            String submittedByName,
            Role submittedByRole,
            String bookingCode,
            String title,
            String description,
            ComplaintStatus status,
            String adminResolution,
            Instant createdAt
    ) {}
}
