package com.maintenance.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record TechnicianRequest(
        @NotBlank(message = "Technician name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String name,

        @NotBlank(message = "Specialization is required")
        @Size(max = 100, message = "Specialization must be at most 100 characters")
        String specialization,

        @Email(message = "Invalid email format")
        String email,

        @Pattern(regexp = "^[0-9+\\-\\s]{7,15}$", message = "Invalid phone number")
        String phone,

        Boolean available                // defaults to true when null
) {}
