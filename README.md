# Industrial Machine Maintenance Management System (IMMS)

A full-stack web application to manage industrial machines, technicians, fault logs and maintenance records in one system. The backend is built with Java and Spring Boot, and the frontend with Angular.

## Features
- Manage machines (add, view, update, delete)
- Manage technicians
- Log machine faults and track their status
- Maintain maintenance records for each machine
- Request validation with clear error responses
- Interactive API documentation with Swagger UI

## Tech Stack
| Layer | Technologies |
|-------|--------------|
| Backend | Java, Spring Boot, Spring Data JPA, Hibernate, Bean Validation |
| Database | PostgreSQL |
| Frontend | Angular, HTML, CSS, TypeScript |
| API Testing | Postman, Swagger UI |
| Tools | Git, GitHub, IntelliJ IDEA |

## Architecture

```mermaid
flowchart LR
    A[Angular Frontend] -->|HTTP / JSON| B[Controller]
    B --> C[Service]
    C --> D[Service Implementation]
    D --> E[Repository<br/>Spring Data JPA]
    E --> F[(PostgreSQL)]
```

The backend follows a layered architecture:
- **Controller**: handles HTTP requests and responses
- **Service / ServiceImpl**: business logic
- **Repository**: database access using Spring Data JPA and Hibernate

## Screenshots
> Add your screenshots to a `screenshots/` folder and update the file names below.

| Dashboard | Machine List |
|-----------|--------------|
| ![Dashboard](screenshots/dashboard.png) | ![Machines](screenshots/machines.png) |

| Fault Logs | Swagger UI |
|------------|------------|
| ![Fault Logs](screenshots/fault-logs.png) | ![Swagger](screenshots/swagger.png) |

## Installation

### Prerequisites
- JDK 17 (or the version used in your `pom.xml`)
- Maven
- PostgreSQL
- Node.js and Angular CLI

### 1. Clone the repository
```bash
git clone https://github.com/pranjalihule1711/industrial-machine-maintenance.git
cd industrial-machine-maintenance
```

### 2. Set up the database
Create a PostgreSQL database:
```sql
CREATE DATABASE imms_db;
```

### 3. Configure the backend
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/imms_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

### 4. Run the backend
```bash
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`

### 5. Run the frontend
```bash
cd frontend      # use your Angular folder name
npm install
ng serve
```
Frontend runs at `http://localhost:4200`

## API Documentation
Swagger UI: `http://localhost:8080/swagger-ui/index.html`

## API Endpoints
> Replace these with the exact paths from your controllers.

### Machines
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/machines` | Get all machines |
| GET | `/api/machines/{id}` | Get machine by ID |
| POST | `/api/machines` | Add a new machine |
| PUT | `/api/machines/{id}` | Update a machine |
| DELETE | `/api/machines/{id}` | Delete a machine |

### Technicians
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/technicians` | Get all technicians |
| POST | `/api/technicians` | Add a technician |
| PUT | `/api/technicians/{id}` | Update a technician |
| DELETE | `/api/technicians/{id}` | Delete a technician |

### Fault Logs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/fault-logs` | Get all fault logs |
| POST | `/api/fault-logs` | Log a new fault |
| PUT | `/api/fault-logs/{id}` | Update a fault log |
| DELETE | `/api/fault-logs/{id}` | Delete a fault log |

### Maintenance Records
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/maintenance` | Get all maintenance records |
| POST | `/api/maintenance` | Add a maintenance record |
| PUT | `/api/maintenance/{id}` | Update a record |
| DELETE | `/api/maintenance/{id}` | Delete a record |

## Author
**Pranjali Hule**
[LinkedIn](https://www.linkedin.com/in/pranjali-hule-a10660248) | [GitHub](https://github.com/pranjalihule1711)
