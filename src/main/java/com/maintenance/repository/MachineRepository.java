package com.maintenance.repository;
import com.maintenance.entity.Machine; import com.maintenance.enums.MachineStatus; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface MachineRepository extends JpaRepository<Machine,Long>{ Optional<Machine> findByMachineCode(String code); List<Machine> findByStatus(MachineStatus status); List<Machine> findByMachineTypeId(Long typeId); }
