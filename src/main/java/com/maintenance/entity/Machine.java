package com.maintenance.entity;

import com.maintenance.enums.MachineCriticality;
import com.maintenance.enums.MachineStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity @Table(name="machines")
public class Machine {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotBlank private String machineCode;
    @NotBlank private String name;
    private String manufacturer;
    private String model;
    private String location;
    private Double operatingHours = 0.0;
    @Enumerated(EnumType.STRING) private MachineStatus status = MachineStatus.IDLE;
    @Enumerated(EnumType.STRING) private MachineCriticality criticality = MachineCriticality.MEDIUM;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="machine_type_id", nullable=false) private MachineType machineType;
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getMachineCode(){return machineCode;} public void setMachineCode(String v){machineCode=v;}
    public String getName(){return name;} public void setName(String v){name=v;}
    public String getManufacturer(){return manufacturer;} public void setManufacturer(String v){manufacturer=v;}
    public String getModel(){return model;} public void setModel(String v){model=v;}
    public String getLocation(){return location;} public void setLocation(String v){location=v;}
    public Double getOperatingHours(){return operatingHours;} public void setOperatingHours(Double v){operatingHours=v;}
    public MachineStatus getStatus(){return status;} public void setStatus(MachineStatus v){status=v;}
    public MachineCriticality getCriticality(){return criticality;} public void setCriticality(MachineCriticality v){criticality=v;}
    public MachineType getMachineType(){return machineType;} public void setMachineType(MachineType v){machineType=v;}
}
