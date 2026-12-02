package com.maintenance.dto.response;

import com.maintenance.entity.Technician;

public record TechnicianResponse(
        Long id,
        String name,
        String specialization,
        String email,
        String phone,
        boolean available
) {
    public static TechnicianResponse from(Technician e) {
        return new TechnicianResponse(e.getId(), e.getName(), e.getSpecialization(),
                e.getEmail(), e.getPhone(), e.isAvailable());
    }
}
