package com.maintenance.repository;
import com.maintenance.entity.MachineType; import org.springframework.data.jpa.repository.JpaRepository; import java.util.Optional;
public interface MachineTypeRepository extends JpaRepository<MachineType,Long>{ Optional<MachineType> findByNameIgnoreCase(String name); }
