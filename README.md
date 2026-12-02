# Industrial Machine Maintenance Management System

A Spring Boot REST API project for managing industrial machines, machine types, technicians, machine faults and maintenance history.

## 5 Core Entities

1. MachineType - category/type of machine.
2. Machine - industrial asset and its operating status.
3. Technician - maintenance employee and availability.
4. FaultLog - faults reported against a machine.
5. MaintenanceRecord - completed maintenance history with cost and downtime.

## Relationship

MachineType 1 ---- N Machine
Machine 1 ---- N FaultLog
Machine 1 ---- N MaintenanceRecord
Technician 1 ---- N FaultLog
Technician 1 ---- N MaintenanceRecord

## Technologies

Java 21, Spring Boot 3.5.6, Spring Web, Spring Data JPA, PostgreSQL, Bean Validation, OpenAPI/Swagger, Maven.

## Database

Create PostgreSQL database:

CREATE DATABASE industrial_maintenance;

Then update username/password in application.properties.

## Run

mvn clean spring-boot:run

Swagger: http://localhost:8080/swagger-ui.html

## Main APIs

Machine Types: /api/machine-types
Machines: /api/machines
Technicians: /api/technicians
Fault Logs: /api/fault-logs
Maintenance Records: /api/maintenance-records

## Example Machine POST

POST /api/machines
Content-Type: application/json

{
  "machineCode": "CNC-001",
  "name": "CNC Lathe",
  "manufacturer": "Siemens",
  "model": "SL-500",
  "location": "Plant A",
  "operatingHours": 1250.5,
  "status": "RUNNING",
  "criticality": "HIGH",
  "machineType": { "id": 1 }
}

## Example Fault POST

POST /api/fault-logs

{
  "faultCode": "F-1001",
  "description": "Abnormal spindle vibration",
  "severity": "HIGH",
  "status": "OPEN",
  "machine": { "id": 1 },
  "technician": { "id": 1 }
}

## Example Maintenance Record POST

POST /api/maintenance-records

{
  "maintenanceDate": "2026-10-05",
  "maintenanceType": "PREVENTIVE",
  "description": "Lubrication and bearing inspection",
  "cost": 4500,
  "downtimeHours": 3.5,
  "remarks": "Machine returned to production",
  "machine": { "id": 1 },
  "technician": { "id": 1 }
}

## Extra skills to learn

- REST API design and HTTP status codes
- Spring Boot dependency injection and layered architecture
- JPA relationships: @ManyToOne, @OneToMany
- JPQL/derived queries and pagination
- DTOs and MapStruct/ModelMapper
- Bean Validation
- Global exception handling
- Swagger/OpenAPI and Postman
- PostgreSQL joins, indexes and transactions
- Spring Security + JWT
- Unit testing with JUnit and Mockito
- Git/GitHub
- Docker and Docker Compose
- Basic scheduling with @Scheduled
- Logging with SLF4J
- Basic React frontend integration

## Frontend (HTML / CSS / JavaScript)

Served by Spring Boot from `src/main/resources/static` - no extra server or CORS setup.
Run the app, then open http://localhost:8080/

static/
  index.html          layout + script tags
  css/style.css       all styling
  js/api.js           fetch wrapper (all HTTP calls)
  js/ui.js            formatting, badges, toast, modal, form builder
  js/crud.js          generic table + add/edit/delete page
  js/dashboard.js     dashboard page
  js/machineTypes.js, machines.js, technicians.js, faultLogs.js, maintenance.js   one config per entity
  js/app.js           hash router (#/machines ...)
