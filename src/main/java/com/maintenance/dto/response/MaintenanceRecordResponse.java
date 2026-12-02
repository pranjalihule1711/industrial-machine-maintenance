package com.maintenance.dto.response;

import com.maintenance.entity.MaintenanceRecord;
import com.maintenance.enums.MaintenanceType;
import java.time.LocalDate;

public record MaintenanceRecordResponse(
        Long id,
        LocalDate maintenanceDate,
        MaintenanceType maintenanceType,
        String description,
        Double cost,
        Double downtimeHours,
        String remarks,
        Long machineId,
        String machineCode,
        String machineName,
        Long technicianId,
        String technicianName
) {
    public static MaintenanceRecordResponse from(MaintenanceRecord e) {
        return new MaintenanceRecordResponse(
                e.getId(), e.getMaintenanceDate(), e.getMaintenanceType(), e.getDescription(),
                e.getCost(), e.getDowntimeHours(), e.getRemarks(),
                e.getMachine().getId(), e.getMachine().getMachineCode(), e.getMachine().getName(),
                e.getTechnician().getId(), e.getTechnician().getName());
    }
}
