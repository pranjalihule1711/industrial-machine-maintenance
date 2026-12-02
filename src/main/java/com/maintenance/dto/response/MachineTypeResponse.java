package com.maintenance.dto.response;

import com.maintenance.entity.MachineType;

public record MachineTypeResponse(
        Long id,
        String name,
        String description
) {
    public static MachineTypeResponse from(MachineType e) {
        return new MachineTypeResponse(e.getId(), e.getName(), e.getDescription());
    }
}
