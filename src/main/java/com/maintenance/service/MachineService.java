package com.maintenance.service; import com.maintenance.entity.Machine; import com.maintenance.enums.MachineStatus; import java.util.List;
public interface MachineService extends CrudService<Machine>{ List<Machine> getByStatus(MachineStatus status); List<Machine> getByType(Long typeId); }
