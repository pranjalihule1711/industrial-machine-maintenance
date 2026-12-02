package com.maintenance.entity;

import com.maintenance.enums.MaintenanceType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity @Table(name="maintenance_records")
public class MaintenanceRecord {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotNull private LocalDate maintenanceDate;
    @Enumerated(EnumType.STRING) @NotNull private MaintenanceType maintenanceType;
    private String description;
    private Double cost = 0.0;
    private Double downtimeHours = 0.0;
    private String remarks;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="machine_id", nullable=false) private Machine machine;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="technician_id", nullable=false) private Technician technician;
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public LocalDate getMaintenanceDate(){return maintenanceDate;} public void setMaintenanceDate(LocalDate v){maintenanceDate=v;}
    public MaintenanceType getMaintenanceType(){return maintenanceType;} public void setMaintenanceType(MaintenanceType v){maintenanceType=v;}
    public String getDescription(){return description;} public void setDescription(String v){description=v;}
    public Double getCost(){return cost;} public void setCost(Double v){cost=v;}
    public Double getDowntimeHours(){return downtimeHours;} public void setDowntimeHours(Double v){downtimeHours=v;}
    public String getRemarks(){return remarks;} public void setRemarks(String v){remarks=v;}
    public Machine getMachine(){return machine;} public void setMachine(Machine v){machine=v;}
    public Technician getTechnician(){return technician;} public void setTechnician(Technician v){technician=v;}
}
