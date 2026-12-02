package com.maintenance.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.util.ArrayList;
import java.util.List;

@Entity @Table(name="machine_types")
public class MachineType {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotBlank private String name;
    private String description;
    @JsonIgnore @OneToMany(mappedBy="machineType") private List<Machine> machines = new ArrayList<>();
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getName(){return name;} public void setName(String name){this.name=name;}
    public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
    public List<Machine> getMachines(){return machines;} public void setMachines(List<Machine> machines){this.machines=machines;}
}
