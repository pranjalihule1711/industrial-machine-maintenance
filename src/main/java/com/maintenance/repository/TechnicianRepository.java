package com.maintenance.repository;
import com.maintenance.entity.Technician; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface TechnicianRepository extends JpaRepository<Technician,Long>{ List<Technician> findByAvailableTrue(); }
