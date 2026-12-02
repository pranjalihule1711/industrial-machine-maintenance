package com.maintenance.repository;
import com.maintenance.entity.MaintenanceRecord; import com.maintenance.enums.MaintenanceType; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface MaintenanceRecordRepository extends JpaRepository<MaintenanceRecord,Long>{ List<MaintenanceRecord> findByMachineId(Long machineId); List<MaintenanceRecord> findByTechnicianId(Long technicianId); List<MaintenanceRecord> findByMaintenanceType(MaintenanceType type); }
