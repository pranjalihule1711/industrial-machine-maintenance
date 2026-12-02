package com.maintenance.entity;

import com.maintenance.enums.FaultSeverity;
import com.maintenance.enums.FaultStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity @Table(name="fault_logs")
public class FaultLog {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotBlank private String faultCode;
    @NotBlank private String description;
    @Enumerated(EnumType.STRING) private FaultSeverity severity;
    @Enumerated(EnumType.STRING) private FaultStatus status = FaultStatus.OPEN;
    private LocalDateTime reportedAt = LocalDateTime.now();
    private LocalDateTime resolvedAt;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="machine_id", nullable=false) private Machine machine;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="technician_id") private Technician technician;
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getFaultCode(){return faultCode;} public void setFaultCode(String v){faultCode=v;}
    public String getDescription(){return description;} public void setDescription(String v){description=v;}
    public FaultSeverity getSeverity(){return severity;} public void setSeverity(FaultSeverity v){severity=v;}
    public FaultStatus getStatus(){return status;} public void setStatus(FaultStatus v){status=v;}
    public LocalDateTime getReportedAt(){return reportedAt;} public void setReportedAt(LocalDateTime v){reportedAt=v;}
    public LocalDateTime getResolvedAt(){return resolvedAt;} public void setResolvedAt(LocalDateTime v){resolvedAt=v;}
    public Machine getMachine(){return machine;} public void setMachine(Machine v){machine=v;}
    public Technician getTechnician(){return technician;} public void setTechnician(Technician v){technician=v;}
}
