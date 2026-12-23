# BusGo Java Backend

Spring Boot (Java 21 + Maven Wrapper) REST API for the BusGo Reservation System.

## Folder Structure (`src/main/java/com/busgo/backend/`)

- `config/` — Security, CORS, OpenAPI/Swagger, and demo data seeder
- `controller/` — REST endpoints (`AuthController`, `TripController`, `BookingController`, `OperatorController`, `AdminController`, `ComplaintController`)
- `dto/` — Request and response records
- `entity/` — JPA entities (`User`, `OperatorProfile`, `Bus`, `Route`, `Schedule`, `Booking`, `BookingPassenger`, `Complaint`)
- `enums/` — Domain status and role enums
- `exception/` — Global exception handler and custom exceptions
- `repository/` — Spring Data JPA repositories
- `security/` — JWT service, filter, and user details service
- `service/` — Business logic services

## Prerequisites

- Java 21
- MySQL 8.4 running on `localhost:3306` (database `busgo_db` is auto-created)

Set DB credentials if different from `root` / `root`:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_password"
```

## Run the Backend

```powershell
cd BusGoReservationSystem\backend
.\mvnw.cmd spring-boot:run
```

- API Base URL: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Health Check: `http://localhost:8080/actuator/health`

## Run Tests (uses in-memory H2)

```powershell
.\mvnw.cmd test
```

## Seeded Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@busgo.in` | `admin123` |
| Traveller | `maya@example.com` | `pass123` |
| Operator | `arun@blueline.in` | `pass123` |
