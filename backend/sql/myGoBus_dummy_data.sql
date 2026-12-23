-- Dummy data script for myGoBus MySQL database
-- Run the Spring Boot backend once first (so Hibernate creates the tables),
-- or execute this script after tables exist in `myGoBus`.

CREATE DATABASE IF NOT EXISTS myGoBus;
USE myGoBus;

-- 1. Users (Passwords: admin123 for Admin, pass123 for Traveller & Operator)
INSERT INTO users (id, full_name, email, mobile, password_hash, role, status, created_at) VALUES
(1, 'Platform Admin', 'admin@busgo.in', '+91 90000 00001', '$2a$10$wOdytf1LktZI4etlBCpZ7.93R15BPrE0EbXYu8AN816LuL0sA5/ca', 'ADMIN', 'ACTIVE', NOW()),
(2, 'Maya Kapoor', 'maya@example.com', '+91 98765 43210', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'TRAVELLER', 'ACTIVE', NOW()),
(3, 'Rohan Das', 'rohan@example.com', '+91 97410 22118', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'TRAVELLER', 'ACTIVE', NOW()),
(4, 'Arun Mehta', 'arun@blueline.in', '+91 98111 22334', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'OPERATOR', 'ACTIVE', NOW()),
(5, 'N. Ramesh', 'hello@skyway.in', '+91 98222 33445', '$2a$10$tg8yVxCibepgYPor3XT9VeiIh.DTAAAvDPNLlL0ObaoB2xUg1vDG2', 'OPERATOR', 'ACTIVE', NOW());

-- 2. Operator Profiles
INSERT INTO operator_profiles (id, user_id, company_name, owner_name, contact_email, contact_phone, address, license_number, verification_status, created_at) VALUES
(1, 4, 'BlueLine Express', 'Arun Mehta', 'arun@blueline.in', '+91 98111 22334', 'Bengaluru, Karnataka', 'KA-OP-2024-001', 'VERIFIED', NOW()),
(2, 5, 'Skyway Coaches', 'N. Ramesh', 'hello@skyway.in', '+91 98222 33445', 'Hyderabad, Telangana', 'TS-OP-2025-014', 'PENDING', NOW());

-- 3. Buses
INSERT INTO buses (id, operator_id, bus_number, bus_type, capacity, amenities, blocked_seats, active) VALUES
(1, 1, 'KA 01 AB 2210', 'AC Sleeper', 24, 'AC · Wi-Fi · Charging', 'D1', true),
(2, 1, 'KA 05 MN 8834', 'Volvo Multi-Axle', 24, 'AC · Wi-Fi', '', true),
(3, 2, 'TS 09 MN 2201', 'AC Seater', 24, 'AC · Charging', '', true);

-- 4. Routes
INSERT INTO routes (id, operator_id, source, destination, intermediate_stops, active) VALUES
(1, 1, 'Bengaluru', 'Chennai', 'Krishnagiri · Vellore', true),
(2, 1, 'Bengaluru', 'Hyderabad', 'Kurnool', true),
(3, 2, 'Hyderabad', 'Bengaluru', 'Anantapur', true);

-- 5. Schedules
INSERT INTO schedules (id, bus_id, route_id, departure_time, arrival_time, duration, operating_days, fare, active) VALUES
(1, 1, 1, '07:30', '13:15', '5h 45m', 'Daily', 980.00, true),
(2, 2, 2, '21:00', '06:30', '9h 30m', 'Mon · Wed · Fri', 1250.00, true),
(3, 3, 3, '22:00', '06:00', '8h 00m', 'Daily', 1100.00, true);

-- 6. Sample Bookings
INSERT INTO bookings (id, booking_code, traveller_id, schedule_id, journey_date, seat_numbers, total_fare, status, cancellation_reason, created_at) VALUES
(1, 'BG-826401', 2, 1, DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'A3, A4', 1960.00, 'CONFIRMED', NULL, NOW()),
(2, 'BG-794203', 3, 2, DATE_ADD(CURDATE(), INTERVAL 5 DAY), 'B2', 1250.00, 'CONFIRMED', NULL, NOW());

-- 7. Sample Booking Passengers
INSERT INTO booking_passengers (id, booking_id, full_name, age, gender, seat_number) VALUES
(1, 1, 'Maya Kapoor', 29, 'Female', 'A3'),
(2, 1, 'Aarav Kapoor', 31, 'Male', 'A4'),
(3, 2, 'Rohan Das', 27, 'Male', 'B2');

-- 8. Sample Complaints
INSERT INTO complaints (id, complaint_code, submitted_by_id, booking_code, title, description, status, admin_resolution, created_at) VALUES
(1, 'CP-2041', 2, 'BG-826401', 'Boarding point unclear', 'Need exact pickup landmark at Majestic.', 'OPEN', NULL, NOW()),
(2, 'CP-2038', 4, NULL, 'Schedule sync delay', 'Departure time update took extra time to reflect.', 'IN_PROGRESS', 'Checking timetable sync', NOW());
