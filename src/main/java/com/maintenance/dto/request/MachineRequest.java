package com.maintenance.dto.request;

import com.maintenance.enums.MachineCriticality;
import com.maintenance.enums.MachineStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record MachineRequest(
        @NotBlank(message = "Machine code is required")
        @Size(max = 50, message = "Machine code must be at most 50 characters")
        String machineCode,

        @NotBlank(message = "Machine name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String name,

        @Size(max = 100) String manufacturer,
        @Size(max = 100) String model,
        @Size(max = 100) String location,

        @PositiveOrZero(message = "Operating hours cannot be negative")
        Double operatingHours,

        MachineStatus status,            // defaults to IDLE when null
        MachineCriticality criticality,  // defaults to MEDIUM when null

        @NotNull(message = "machineTypeId is required")
        Long machineTypeId
) {}
