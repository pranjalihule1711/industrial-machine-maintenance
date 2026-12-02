package com.maintenance.dto.request;

import com.maintenance.enums.MaintenanceType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record MaintenanceRecordRequest(
        @NotNull(message = "Maintenance date is required")
        @PastOrPresent(message = "Maintenance date cannot be in the future")
        LocalDate maintenanceDate,

        @NotNull(message = "Maintenance type is required")
        MaintenanceType maintenanceType,

        @Size(max = 500, message = "Description must be at most 500 characters")
        String description,

        @PositiveOrZero(message = "Cost cannot be negative")
        Double cost,

        @PositiveOrZero(message = "Downtime hours cannot be negative")
        Double downtimeHours,

        @Size(max = 500, message = "Remarks must be at most 500 characters")
        String remarks,

        @NotNull(message = "machineId is required")
        Long machineId,

        @NotNull(message = "technicianId is required")
        Long technicianId
) {}
