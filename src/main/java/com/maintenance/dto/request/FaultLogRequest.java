package com.maintenance.dto.request;

import com.maintenance.enums.FaultSeverity;
import com.maintenance.enums.FaultStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record FaultLogRequest(
        @NotBlank(message = "Fault code is required")
        @Size(max = 50, message = "Fault code must be at most 50 characters")
        String faultCode,

        @NotBlank(message = "Description is required")
        @Size(max = 500, message = "Description must be at most 500 characters")
        String description,

        @NotNull(message = "Severity is required")
        FaultSeverity severity,

        FaultStatus status,              // defaults to OPEN when null

        @NotNull(message = "machineId is required")
        Long machineId,

        Long technicianId                // optional - can be assigned later
) {}
