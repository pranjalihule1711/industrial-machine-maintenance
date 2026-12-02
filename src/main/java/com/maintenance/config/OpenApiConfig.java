package com.maintenance.config;
import io.swagger.v3.oas.models.OpenAPI; import io.swagger.v3.oas.models.info.Info; import org.springframework.context.annotation.Bean; import org.springframework.context.annotation.Configuration;
@Configuration public class OpenApiConfig{@Bean public OpenAPI maintenanceApi(){return new OpenAPI().info(new Info().title("Industrial Machine Maintenance API").version("1.0").description("REST API for machine maintenance, faults, technicians and maintenance history."));}}
