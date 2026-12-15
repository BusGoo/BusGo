# Requirements and Frontend Traceability

This document maps the requirements in `UnderstandingProjectRequirementsStage1.docx` to planned backend work. The UI currently provides mock screens and is not proof of backend implementation.

## Traveller Requirements

| Requirement | Backend milestone | Key checks |
|---|---|---|
| FR-T01 Registration | Phase 4 | Required fields, uniqueness, safe password storage |
| FR-T02 Login | Phase 4 | Invalid credentials, role/account state |
| FR-T03 Logout | Phase 4 | Session/token lifecycle |
| FR-T04 Manage Profile | Phase 5 | Ownership, validation, password/contact policy |
| FR-T05 Search Buses | Phase 7 | Source/destination/date validation and query performance |
| FR-T06 View Available Buses | Phase 7 | Only eligible trips and accurate availability |
| FR-T07 View Bus Details | Phase 7 | Correct bus, trip, time, route, fare and seats |
| FR-T08 Check Seat Availability | Phase 7 | Per-trip current seat state |
| FR-T09 Select Seat | Phase 7 | Seat belongs to trip and is available |
| FR-T10 Passenger Details | Phase 8 | Required fields and validation; confirm fields with owner |
| FR-T11 Book Ticket | Phase 8 | Booking lifecycle; payment is undecided |
| FR-T12 Booking Confirmation | Phase 8 | Return persisted booking information |
| FR-T13 Booking History | Phase 8 | Traveller sees only own bookings |
| FR-T14 Booking Details | Phase 8 | Ownership and full booking detail |
| FR-T15 Cancel Booking | Phase 9 | Policy and refund decision required |
| FR-T16 View Ticket | Phase 8 | Ticket retrieval/download requirements |

## Operator Requirements

| Requirement | Backend milestone | Key checks |
|---|---|---|
| FR-O01 Operator Registration | Phase 5 | Persist pending application |
| FR-O02 Operator Login | Phase 4-5 | Pending/inactive/suspended access denial |
| FR-O03 Operator Logout | Phase 4 | Secure session termination |
| FR-O04 Manage Operator Profile | Phase 5 | Owner-only updates |
| FR-O05 Add Bus | Phase 6 | Required fields and duplicate bus number |
| FR-O06 Manage Buses | Phase 6 | Ownership and upcoming-booking constraints |
| FR-O07 Configure Seat Layout | Phase 6 | Layout/capacity consistency |
| FR-O08 Manage Routes | Phase 6 | Source, destination, optional stops |
| FR-O09 Manage Schedules | Phase 6 | Prevent same-bus overlapping trips |
| FR-O10 Manage Fares | Phase 6 | Changes apply to future bookings only |
| FR-O11 View Seat Availability | Phase 7 | Booking/block state and operator seat blocking |
| FR-O12 View Bookings | Phase 8 | Operator sees own buses only |
| FR-O13 View Passenger List | Phase 8 | Trip scope and minimum necessary PII |
| FR-O14 Cancel or Reschedule Trip | Phase 9 | Affected bookings, notifications and refund policy |
| FR-O15 Report Issues and Track Complaints | Phase 9 | Submit and track until resolved/closed |
| FR-O16 Generate Operator Reports | Phase 10 | Own-business-only reports and date range |

## Admin Requirements

| Requirement | Backend milestone | Key checks |
|---|---|---|
| FR-A01 Admin Login and Logout | Phase 4 | Admin-only access and secure logout |
| FR-A02 Manage User Accounts | Phase 10 | Status and authorized activation/deactivation |
| FR-A03 Manage Operator Accounts | Phase 5 and 10 | Verification/activation/suspension lifecycle |
| FR-A04 Monitor Registered Buses | Phase 6 and 10 | Platform-wide read access |
| FR-A05 Monitor Routes, Schedules and Fares | Phase 6 and 10 | Monitoring without unauthorized editing |
| FR-A06 Monitor Bookings | Phase 8 and 10 | Required booking data and access |
| FR-A07 Manage System-Level Booking Status | Phase 9 | Audited, exceptional intervention |
| FR-A08 Handle Complaints and Reported Issues | Phase 9 | Review, update, resolution and close |
| FR-A09 Generate System Reports | Phase 10 | Date range and platform aggregates |

## Non-Functional Requirements

| Requirement | Planned evidence |
|---|---|
| NFR-01 Performance: 95% under 3 seconds | Load/performance test on search and page APIs |
| NFR-02 Password hashing and HTTPS | Identity configuration review and deployed TLS check |
| NFR-03 Role-based access | API authorization and wrong-role tests |
| NFR-04 Prevent double seat booking | Concurrent integration test with database constraints/transactions |
| NFR-05 99% availability | Hosting/SLO monitoring and availability reporting |
| NFR-06 Atomic changes and daily backup | Transaction tests, scheduled backups and restore rehearsal |
| NFR-07 Usability | User acceptance test: search/book without training |
| NFR-08 Browser/device compatibility | Supported browser and responsive test matrix |
| NFR-09 Scalability | Capacity/load test and query/index review |
| NFR-10 Modular maintainability | Architecture review, build/test automation and documented boundaries |

## Unresolved Requirement Details

The requirements explicitly leave FR-T11 payment undecided. The following must be clarified before the related work is implemented:

- Whether payment is in the first release
- When a booking becomes confirmed
- Cancellation window and eligibility
- Refund/fee policy
- Operator-cancelled-trip compensation
- Passenger data requirements
- Seat hold expiration, if any
- Admin booking intervention audit requirements
- Operator verification evidence and rejection workflow
