package com.maintenance.repository;
import com.maintenance.entity.FaultLog; import com.maintenance.enums.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface FaultLogRepository extends JpaRepository<FaultLog,Long>{ List<FaultLog> findByMachineId(Long machineId); List<FaultLog> findByStatus(FaultStatus status); List<FaultLog> findBySeverity(FaultSeverity severity); }
