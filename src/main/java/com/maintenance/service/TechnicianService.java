package com.maintenance.service; import com.maintenance.entity.Technician; import java.util.List;
public interface TechnicianService extends CrudService<Technician>{ List<Technician> getAvailable(); }
