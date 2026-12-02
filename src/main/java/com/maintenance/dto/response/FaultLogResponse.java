package com.maintenance.dto.response;

import com.maintenance.entity.FaultLog;
import com.maintenance.enums.FaultSeverity;
import com.maintenance.enums.FaultStatus;
import java.time.LocalDateTime;

public record FaultLogResponse(
        Long id,
        String faultCode,
        String description,
        FaultSeverity severity,
        FaultStatus status,
        LocalDateTime reportedAt,
        LocalDateTime resolvedAt,
        Long machineId,
        String machineCode,
        String machineName,
        Long technicianId,
        String technicianName
) {
    public static FaultLogResponse from(FaultLog e) {
        return new FaultLogResponse(
                e.getId(), e.getFaultCode(), e.getDescription(), e.getSeverity(),
                e.getStatus(), e.getReportedAt(), e.getResolvedAt(),
                e.getMachine().getId(), e.getMachine().getMachineCode(), e.getMachine().getName(),
                e.getTechnician() != null ? e.getTechnician().getId() : null,
                e.getTechnician() != null ? e.getTechnician().getName() : null);
    }
}
