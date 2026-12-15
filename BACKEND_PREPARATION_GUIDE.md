# BusGoReservationSystem: Backend Preparation Guide

## Frontend Communication

The React frontend would communicate with ASP.NET Core Web API through HTTP requests. JSON would be used for request and response bodies.

Current frontend operations will need to be replaced or extended with API calls and loading/error states.

## Required Modules

1. Authentication and role management
2. Traveller profile and bookings
3. Operator registration and verification
4. Bus management
5. Route management
6. Schedule and fare management
7. Seat layout and availability
8. Booking and passenger management
9. Trip cancellation/rescheduling
10. Complaints and resolutions
11. Reports
12. Payment, only if approved

## Authentication

The backend must:

- Hash passwords
- Authenticate credentials
- Terminate sessions/logout
- Issue a secure session or token
- Enforce Traveller, Operator and Admin roles
- Reject pending, suspended or inactive operator accounts

## Authorization

The backend must enforce:

- Traveller ownership of their bookings/profile
- Operator ownership of buses/routes/schedules/bookings/passenger lists
- Admin platform monitoring and intervention permissions
- Account status restrictions

## Database Dependency Overview

The domain will eventually need relationships between:

- Users and roles
- Operators and company profile
- Operators and buses
- Buses and seat layouts
- Routes and intermediate stops
- Schedules and trips
- Trips and seats
- Travellers and bookings
- Bookings and passengers
- Complaints and resolutions
- Payments, if payment is approved

## Booking Integrity

The backend must prevent double booking of the same seat for the same trip. Booking creation and status changes should be atomic according to the requirements.

## Suggested Development Order

1. Authentication and role model
2. Accounts and profiles
3. Buses, routes and schedules
4. Seat layouts and seat inventory
5. Search
6. Passenger and booking creation
7. Booking history/cancellation
8. Complaints
9. Reports
10. Payment decision and implementation

## Integration Preparation

Before changing the frontend, define:

- API URL and environment configuration
- JSON request/response shapes
- Authentication token/cookie strategy
- Validation responses
- Loading/error conventions
- Pagination and filtering
- Booking and cancellation state transitions
- Fare change behavior
