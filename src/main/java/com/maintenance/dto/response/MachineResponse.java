package com.maintenance.dto.response;

import com.maintenance.entity.Machine;
import com.maintenance.enums.MachineCriticality;
import com.maintenance.enums.MachineStatus;

public record MachineResponse(
        Long id,
        String machineCode,
        String name,
        String manufacturer,
        String model,
        String location,
        Double operatingHours,
        MachineStatus status,
        MachineCriticality criticality,
        Long machineTypeId,
        String machineTypeName
) {
    public static MachineResponse from(Machine e) {
        return new MachineResponse(
                e.getId(), e.getMachineCode(), e.getName(), e.getManufacturer(),
                e.getModel(), e.getLocation(), e.getOperatingHours(),
                e.getStatus(), e.getCriticality(),
                e.getMachineType() != null ? e.getMachineType().getId() : null,
                e.getMachineType() != null ? e.getMachineType().getName() : null);
    }
}
