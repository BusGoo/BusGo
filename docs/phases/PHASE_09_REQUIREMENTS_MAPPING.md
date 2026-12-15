# Phase 9: Functional Requirements Mapping

## Scope

This mapping compares the actual source code with `UnderstandingProjectRequirementsStage1.docx`.

Status meanings:

- **Implemented in frontend**: visible and interactive UI behavior exists
- **Partially implemented**: UI or local state exists, but data persistence/authentication is missing
- **Not implemented**: no meaningful frontend behavior exists
- **Backend-dependent**: real behavior can only be supplied by future backend services

## Traveller Requirements

| ID | Requirement | Frontend page | Existing implementation | Missing behavior | Backend dependency |
|---|---|---|---|---|---|
| FR-T01 | Registration | `Traveller.tsx`, `Auth` | Registration fields and a page transition | No validation or persistence | Account creation |
| FR-T02 | Login | `Traveller.tsx`, `Auth` | Login fields and profile navigation | No credential authentication | Session or token authentication |
| FR-T03 | Logout | Profile UI and workspace UI | Profile/log out buttons exist | Traveller log out is not connected | Session termination |
| FR-T04 | Manage profile | `Profile` | Static profile fields | No loading/save/password update | Profile retrieval/update |
| FR-T05 | Search buses | `Home`, `SearchBar` | Source/destination/date UI | Entered values are not stored or submitted | Trip search |
| FR-T06 | Available buses | `SearchResults` | Static bus cards | No dynamic response | Search result retrieval |
| FR-T07 | Bus details | Bus cards | Number, type, times and fare shown | No dedicated detail record | Trip/bus detail retrieval |
| FR-T08 | Seat availability | `SeatMap` | Hardcoded booked/blocked seats | No real trip seat state | Seat inventory |
| FR-T09 | Select seats | `Seats` | Local selected-seat state | No seat lock or booking object | Atomic seat reservation |
| FR-T10 | Passenger details | `Passengers` | Name, age and gender fields | No state or submit validation | Passenger persistence |
| FR-T11 | Book ticket/payment | `Passengers` | Proceed button only | No payment or booking submission | Booking/payment decision is unresolved |
| FR-T12 | Booking confirmation | `Confirmation` | Static success ticket | No backend booking response | Booking creation and response |
| FR-T13 | Booking history | `MyBookings` | Mock bookings and local tabs | No account-scoped history | Booking list query |
| FR-T14 | Booking details | `BookingDetail` | Static detail UI | Not linked to selected record | Booking detail query |
| FR-T15 | Cancel booking | `BookingDetail` | Modal UI | Modal only, no status change | Cancellation/refund policy |
| FR-T16 | View ticket | Confirmation/ticket card | Static ticket UI | No independent ticket route or download | Ticket retrieval/generation |

## Admin Requirements

| ID | Requirement | Frontend page | Existing implementation | Missing behavior | Backend dependency |
|---|---|---|---|---|---|
| FR-A01 | Admin login/logout | `PortalAuth`, Workspace | Login navigation and exit | No credentials/session | Authentication and logout |
| FR-A02 | Manage traveller accounts | Admin Traveller panel | Static table | No activation/deactivation | Account status operations |
| FR-A03 | Manage operator accounts | Admin Operator panel | Static status examples | No verification/status actions | Verify/activate/deactivate/suspend |
| FR-A04 | Monitor registered buses | Admin Buses panel | Static read-only table | No live data | Platform bus queries |
| FR-A05 | Monitor routes/schedules/fares | Admin Routes panel | Static read-only table | No live data | Platform monitoring queries |
| FR-A06 | Monitor bookings | Admin Booking panel | Static table | No live data/search | Platform booking queries |
| FR-A07 | Manage system booking status | Admin Issues panel | Static statuses | No update operations | Atomic intervention updates |
| FR-A08 | Handle complaints/issues | Admin Complaints/Issues panels | Static tables | No resolution workflow | Complaint update/resolution |
| FR-A09 | Generate reports | Admin Reports | Static charts and values | No report generation | Report queries/export |

## Bus Operator Requirements

| ID | Requirement | Frontend page | Existing implementation | Missing behavior | Backend dependency |
|---|---|---|---|---|---|
| FR-O01 | Operator registration | `PortalAuth` | Registration and pending UI | No persistence or verification | Operator application |
| FR-O02 | Operator login | `PortalAuth` | Login navigation | No status enforcement | Verified-active authentication |
| FR-O03 | Operator logout | Sidebar exit | Local role reset | No server session termination | Secure logout |
| FR-O04 | Operator profile | `OperatorProfile` | Static fields | No save | Profile update |
| FR-O05 | Add bus | Manage Buses | Add button and static table | No form/persistence | Bus creation/duplicate validation |
| FR-O06 | Manage buses | Manage Buses | Static bus list | No edit/deactivate/delete | Bus management |
| FR-O07 | Configure seat layout | Seat Layout | Local seat map state | No persistence | Layout persistence |
| FR-O08 | Manage routes | Manage Routes | Static table | No CRUD form | Route CRUD |
| FR-O09 | Manage schedules | Schedules/Fares | Static table | No CRUD/overlap check | Schedule management |
| FR-O10 | Manage fares | Schedules/Fares | Fare values shown | No update | Fare version/future-booking rules |
| FR-O11 | Seat availability/blocking | Trip management | Static seat map/counts | No trip-state persistence | Seat inventory/blocking |
| FR-O12 | View bookings | Operator Bookings | Static table | No filtering/live data | Operator-scoped booking queries |
| FR-O13 | Passenger list | Passenger Lists | Static table | No trip-specific live data | Passenger manifest |
| FR-O14 | Cancel/reschedule trip | Cancel/Reschedule | Static notice/request table | No status changes/notifications | Trip changes and affected bookings |
| FR-O15 | Report and track issues | Issues/Complaints | Static table | No submission/tracking | Issue CRUD |
| FR-O16 | Generate reports | Reports | Static charts | No report generation | Operator report queries |

## Non-Functional Requirements

| ID | Requirement | Frontend evidence | Current status |
|---|---|---|---|
| NFR-01 | 95% search/page load under 3 seconds | Vite build works, no performance measurement | Not measured |
| NFR-02 | HTTPS and hashed passwords | No authentication implementation | Not implemented |
| NFR-03 | Role-based access | Local role state only | Not secure |
| NFR-04 | Prevent double booking | Static mock seat state | Not implemented |
| NFR-05 | 99% availability | No backend/deployment | Not implemented |
| NFR-06 | Atomic updates and daily backups | No backend/database | Not implemented |
| NFR-07 | Usability | UI prototype is usable visually | Not measured |
| NFR-08 | Major browsers/mobile | Responsive CSS exists | Not formally tested |
| NFR-09 | Scalability | Static frontend | Backend concern |
| NFR-10 | Modular maintainability | Components are split into modules | Frontend partly satisfies; backend architecture is future work |
