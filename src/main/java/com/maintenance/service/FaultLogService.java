package com.maintenance.service; import com.maintenance.entity.FaultLog; import com.maintenance.enums.*; import java.util.List;
public interface FaultLogService extends CrudService<FaultLog>{ List<FaultLog> getByMachine(Long machineId); List<FaultLog> getByStatus(FaultStatus status); List<FaultLog> getBySeverity(FaultSeverity severity); FaultLog resolve(Long id); }
