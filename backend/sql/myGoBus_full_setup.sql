-- ============================================================================
-- BusGo Reservation System - Complete MySQL Database Script (Schema + Data)
-- Database: myGoBus
-- Import this directly in MySQL Workbench or MySQL CLI from scratch.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS myGoBus
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE myGoBus;

-- Disable FK checks for clean re-import
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS complaints;
DROP TABLE IF EXISTS booking_passengers;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS schedules;
DROP TABLE IF EXISTS routes;
DROP TABLE IF EXISTS buses;
DROP TABLE IF EXISTS operator_profiles;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- 1. TABLES
-- ============================================================================

CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(255) NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE operator_profiles (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255) NULL,
    contact_phone VARCHAR(255) NULL,
    address VARCHAR(255) NULL,
    license_number VARCHAR(255) NULL,
    verification_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_operator_user (user_id),
    CONSTRAINT fk_operator_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE buses (
    id BIGINT NOT NULL AUTO_INCREMENT,
    operator_id BIGINT NOT NULL,
    bus_number VARCHAR(255) NOT NULL,
    bus_type VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    amenities VARCHAR(255) NULL,
    blocked_seats VARCHAR(255) NULL,
    active BIT(1) NOT NULL DEFAULT b'1',
    PRIMARY KEY (id),
    UNIQUE KEY uk_buses_number (bus_number),
    CONSTRAINT fk_bus_operator FOREIGN KEY (operator_id) REFERENCES operator_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE routes (
    id BIGINT NOT NULL AUTO_INCREMENT,
    operator_id BIGINT NOT NULL,
    source VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    intermediate_stops VARCHAR(255) NULL,
    active BIT(1) NOT NULL DEFAULT b'1',
    PRIMARY KEY (id),
    CONSTRAINT fk_route_operator FOREIGN KEY (operator_id) REFERENCES operator_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE schedules (
    id BIGINT NOT NULL AUTO_INCREMENT,
    bus_id BIGINT NOT NULL,
    route_id BIGINT NOT NULL,
    departure_time VARCHAR(255) NOT NULL,
    arrival_time VARCHAR(255) NOT NULL,
    duration VARCHAR(255) NULL,
    operating_days VARCHAR(255) NULL,
    fare DECIMAL(10, 2) NOT NULL,
    active BIT(1) NOT NULL DEFAULT b'1',
    PRIMARY KEY (id),
    CONSTRAINT fk_schedule_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
    CONSTRAINT fk_schedule_route FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE bookings (
    id BIGINT NOT NULL AUTO_INCREMENT,
    booking_code VARCHAR(255) NOT NULL,
    traveller_id BIGINT NOT NULL,
    schedule_id BIGINT NOT NULL,
    journey_date DATE NOT NULL,
    seat_numbers VARCHAR(255) NOT NULL,
    total_fare DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'CONFIRMED',
    cancellation_reason VARCHAR(255) NULL,
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_bookings_code (booking_code),
    CONSTRAINT fk_booking_traveller FOREIGN KEY (traveller_id) REFERENCES users(id),
    CONSTRAINT fk_booking_schedule FOREIGN KEY (schedule_id) REFERENCES schedules(id)
) ENGINE=InnoDB;

CREATE TABLE booking_passengers (
    id BIGINT NOT NULL AUTO_INCREMENT,
    booking_id BIGINT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(255) NOT NULL,
    seat_number VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_passenger_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE complaints (
    id BIGINT NOT NULL AUTO_INCREMENT,
    complaint_code VARCHAR(255) NOT NULL,
    submitted_by_id BIGINT NOT NULL,
    booking_code VARCHAR(255) NULL,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(1000) NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'OPEN',
    admin_resolution VARCHAR(1000) NULL,
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_complaints_code (complaint_code),
    CONSTRAINT fk_complaint_user FOREIGN KEY (submitted_by_id) REFERENCES users(id)
) ENGINE=InnoDB;

-- ============================================================================
-- 2. DUMMY DATA
-- Passwords:
--   admin@busgo.in   -> admin123
--   all other users  -> pass123
-- ============================================================================

INSERT INTO users (id, full_name, email, mobile, password_hash, role, status, created_at) VALUES
(1, 'Platform Admin', 'admin@busgo.in', '+91 90000 00001', '$2a$10$wOdytf1LktZI4etlBCpZ7.93R15BPrE0EbXYu8AN816LuL0sA5/ca', 'ADMIN', 'ACTIVE', NOW()),
(2, 'Maya Kapoor', 'maya@example.com', '+91 98765 43210', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'TRAVELLER', 'ACTIVE', NOW()),
(3, 'Rohan Das', 'rohan@example.com', '+91 97410 22118', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'TRAVELLER', 'ACTIVE', NOW()),
(4, 'Arun Mehta', 'arun@blueline.in', '+91 98111 22334', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'OPERATOR', 'ACTIVE', NOW()),
(5, 'N. Ramesh', 'hello@skyway.in', '+91 98222 33445', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'OPERATOR', 'ACTIVE', NOW());

INSERT INTO operator_profiles (id, user_id, company_name, owner_name, contact_email, contact_phone, address, license_number, verification_status, created_at) VALUES
(1, 4, 'BlueLine Express', 'Arun Mehta', 'arun@blueline.in', '+91 98111 22334', 'Bengaluru, Karnataka', 'KA-OP-2024-001', 'VERIFIED', NOW()),
(2, 5, 'Skyway Coaches', 'N. Ramesh', 'hello@skyway.in', '+91 98222 33445', 'Hyderabad, Telangana', 'TS-OP-2025-014', 'PENDING', NOW());

INSERT INTO buses (id, operator_id, bus_number, bus_type, capacity, amenities, blocked_seats, active) VALUES
(1, 1, 'KA 01 AB 2210', 'AC Sleeper', 24, 'AC · Wi-Fi · Charging', 'D1', b'1'),
(2, 1, 'KA 05 MN 8834', 'Volvo Multi-Axle', 24, 'AC · Wi-Fi', '', b'1'),
(3, 2, 'TS 09 MN 2201', 'AC Seater', 24, 'AC · Charging', '', b'1');

INSERT INTO routes (id, operator_id, source, destination, intermediate_stops, active) VALUES
(1, 1, 'Bengaluru', 'Chennai', 'Krishnagiri · Vellore', b'1'),
(2, 1, 'Bengaluru', 'Hyderabad', 'Kurnool', b'1'),
(3, 2, 'Hyderabad', 'Bengaluru', 'Anantapur', b'1');

INSERT INTO schedules (id, bus_id, route_id, departure_time, arrival_time, duration, operating_days, fare, active) VALUES
(1, 1, 1, '07:30', '13:15', '5h 45m', 'Daily', 980.00, b'1'),
(2, 2, 2, '21:00', '06:30', '9h 30m', 'Mon · Wed · Fri', 1250.00, b'1'),
(3, 3, 3, '22:00', '06:00', '8h 00m', 'Daily', 1100.00, b'1');

INSERT INTO bookings (id, booking_code, traveller_id, schedule_id, journey_date, seat_numbers, total_fare, status, cancellation_reason, created_at) VALUES
(1, 'BG-826401', 2, 1, DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'A3, A4', 1960.00, 'CONFIRMED', NULL, NOW()),
(2, 'BG-794203', 3, 2, DATE_ADD(CURDATE(), INTERVAL 5 DAY), 'B2', 1250.00, 'CONFIRMED', NULL, NOW());

INSERT INTO booking_passengers (id, booking_id, full_name, age, gender, seat_number) VALUES
(1, 1, 'Maya Kapoor', 29, 'Female', 'A3'),
(2, 1, 'Aarav Kapoor', 31, 'Male', 'A4'),
(3, 2, 'Rohan Das', 27, 'Male', 'B2');

INSERT INTO complaints (id, complaint_code, submitted_by_id, booking_code, title, description, status, admin_resolution, created_at) VALUES
(1, 'CP-2041', 2, 'BG-826401', 'Boarding point unclear', 'Need exact pickup landmark at Majestic.', 'OPEN', NULL, NOW()),
(2, 'CP-2038', 4, NULL, 'Schedule sync delay', 'Departure time update took extra time to reflect.', 'IN_PROGRESS', 'Checking timetable sync', NOW());
