package com.maintenance.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity @Table(name="technicians")
public class Technician {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotBlank private String name;
    @NotBlank private String specialization;
    @Email private String email;
    private String phone;
    private boolean available = true;
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getName(){return name;} public void setName(String name){this.name=name;}
    public String getSpecialization(){return specialization;} public void setSpecialization(String specialization){this.specialization=specialization;}
    public String getEmail(){return email;} public void setEmail(String email){this.email=email;}
    public String getPhone(){return phone;} public void setPhone(String phone){this.phone=phone;}
    public boolean isAvailable(){return available;} public void setAvailable(boolean available){this.available=available;}
}
