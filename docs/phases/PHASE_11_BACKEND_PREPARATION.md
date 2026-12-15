# Phase 11: Independent Backend Preparation

## Purpose

This phase summarizes what must be understood before developing the ASP.NET Core Web API. It does not provide backend implementation.

## Authentication Module

Backend responsibilities:

- Traveller registration
- Operator registration
- Admin account provisioning or preconfigured admin access
- Login
- Logout
- Password hashing
- Session or token management
- Role claims
- Account status enforcement

Frontend responsibility:

- Collect credentials
- Call authentication operations
- Store a secure session according to selected architecture
- Redirect based on returned role
- Protect UI access through returned state

The backend must never trust the frontend role value alone.

## Traveller Module

Required operations:

- Registration
- Login/logout
- Profile retrieval/update
- Bus search
- Bus/trip details
- Seat availability
- Passenger capture
- Booking creation
- Booking history/detail
- Ticket retrieval
- Cancellation

## Bus Operator Module

Required operations:

- Operator registration
- Verification status
- Operator login/logout
- Profile management
- Bus CRUD
- Route CRUD
- Schedule CRUD
- Fare management
- Seat layout
- Seat blocking
- Operator booking query
- Passenger manifest
- Trip cancel/reschedule
- Operator reports
- Issue submission/tracking

## Admin Module

Required operations:

- Admin login/logout
- Traveller account monitoring/status
- Operator verification/status
- Bus monitoring
- Route/schedule/fare monitoring
- Booking monitoring
- Booking intervention
- Complaint resolution
- Platform reports

## Bus and Route Modules

Data that must eventually be modeled:

- Bus number
- Bus name
- Bus type
- Capacity
- Amenities
- Registration status
- Operator ownership
- Source
- Destination
- Intermediate stops
- Route status

## Schedule and Trip Module

Data that must eventually be modeled:

- Bus
- Route
- Departure
- Arrival
- Operating days or dates
- Trip status
- Fare

The backend must prevent overlapping bus schedules according to FR-O09.

## Seat and Layout Module

Data that must eventually be modeled:

- Bus layout
- Seat number
- Row
- Column
- Seat type
- Trip seat status
- Booking
- Block reason

NFR-04 requires preventing double booking of the same seat for the same trip.

## Booking Module

Required data:

- Booking ID
- Traveller
- Trip
- Passenger details
- Seat assignments
- Fare
- Booking status
- Journey details
- Cancellation details

Booking and status changes must be atomic according to NFR-06.

## Payment Module

Payment is unresolved in FR-T11 and the requirements document says the project is considering payment.

Do not invent payment provider or refund details. The frontend currently has no payment implementation.

## Complaints Module

Required data:

- Submitter
- Role
- Title
- Description
- Status
- Resolution
- Admin and/or operator response history

## Reports Module

Operator reports:

- Total bookings
- Cancelled bookings
- Revenue
- Bus-wise and route-wise occupancy

Admin reports:

- Registered travellers
- Operators
- Buses
- Bookings
- Cancellations
- Overall platform activity

## Suggested Development Order

1. Authentication and role model
2. Traveller and operator account modules
3. Bus, route and schedule modules
4. Seat layout and trip seat inventory
5. Search
6. Booking and passenger modules
7. Cancellation and status transitions
8. Complaints
9. Reports
10. Payment only after a decision

## Database Planning

Before implementation, confirm:

- Business keys and IDs
- Ticket and booking state transitions
- Cancellation/refund rules
- Fare history
- Payment decision
- Seat blocking rules
- Operator account approval workflow
- Required passenger identity fields
- Report date ranges

## Testing Preparation

Test backend operations for:

- Unauthorized role access
- Operator ownership boundaries
- Duplicate bus numbers
- Overlapping schedules
- Double-seat booking
- Cancellation status changes
- Invalid passenger data
- Missing trip records
- Atomic transactions
- Pagination
- Error responses
