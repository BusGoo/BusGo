# Phase 8: Page-by-Page Backend Dependency

## Traveller Pages

| Page | Frontend file/component | Existing input | Existing output | Backend dependency |
|---|---|---|---|---|
| Home | `Traveller.tsx`, `Home` | Search defaults | Static route cards | Route and popular-route data |
| Search buses | `Traveller.tsx`, `SearchBar` | Source, destination, date fields | Navigates to results | Search trips by source, destination and date |
| Search results | `Traveller.tsx`, `SearchResults` | Bus selection | Static `busResults` cards | Trip, operator, bus, fare and availability data |
| Seat selection | `Traveller.tsx`, `Seats`, `SeatMap` | Selected seats | Static fare calculation | Trip seat inventory, locking and fare |
| Passenger details | `Traveller.tsx`, `Passengers` | Name, age, gender UI | Navigation to confirmation | Passenger validation and booking creation |
| Confirmation | `Traveller.tsx`, `Confirmation` | None | Hardcoded ticket | Confirmed booking response |
| Booking history | `Traveller.tsx`, `MyBookings` | Status tab | Filtered mock bookings | Authenticated paginated history |
| Booking details | `Traveller.tsx`, `BookingDetail` | Cancel button | Modal only | Cancellation operation and booking details |
| Traveller login | `Traveller.tsx`, `Auth` | Email/username, password | Navigates to profile | Login session and role validation |
| Traveller registration | `Traveller.tsx`, `Auth` | Name, email, mobile, passwords | Navigates to login | Account creation and validation |
| Traveller profile | `Traveller.tsx`, `Profile` | Profile/password fields | No save action | Profile retrieval and update |

## Operator Pages

| Page | Frontend file/component | Existing input/action | Existing output | Backend dependency |
|---|---|---|---|---|
| Operator login | `Workspace.tsx`, `PortalAuth` | Email, password | Dashboard navigation | Verified-active operator authentication |
| Registration | `Workspace.tsx`, `PortalAuth` | Owner, company, email, mobile, permit, passwords | Pending page | Operator application and pending status |
| Dashboard | `Workspace.tsx`, `Dashboard` | None | Hardcoded statistics | Operator-scoped aggregates |
| Profile | `Workspace.tsx`, `OperatorProfile` | Profile fields | No save | Profile retrieval/update |
| Manage buses | `Workspace.tsx`, `PanelPage` | Add bus button | Static table | Bus CRUD owned by operator |
| Seat layout | `Workspace.tsx`, `SeatWorkspace` | Bus, rows, seat type, selected seats | Local state | Layout persistence |
| Manage routes | `Workspace.tsx`, `PanelPage` | Add route button | Static table | Route CRUD |
| Schedules/fares | `Workspace.tsx`, `PanelPage` | Add schedule button | Static table | Schedule and fare CRUD |
| Seat availability | `Workspace.tsx`, `SeatWorkspace` | Journey, route, seat selection | Hardcoded map | Trip seat inventory/blocking |
| Bookings | `Workspace.tsx`, `PanelPage` | Table controls | Static rows | Operator-only booking query |
| Passenger lists | `Workspace.tsx`, `PanelPage` | Print button | Static rows | Trip passenger manifest |
| Cancel/reschedule | `Workspace.tsx`, `PanelPage` | Submit request button | Static notice/table | Trip status update and traveller notification |
| Issues | `Workspace.tsx`, `PanelPage` | Report issue button | Static table | Complaint/issue submission and tracking |
| Reports | `Workspace.tsx`, `Reports` | Generate report button | Static charts | Operator report queries |

## Admin Pages

| Page | Frontend file/component | Existing input/action | Existing output | Backend dependency |
|---|---|---|---|---|
| Admin login | `Workspace.tsx`, `PortalAuth` | Admin email, password | Dashboard navigation | Admin authentication |
| Dashboard | `Workspace.tsx`, `Dashboard` | None | Hardcoded statistics | Platform-wide aggregates |
| Traveller accounts | `Workspace.tsx`, `PanelPage` | Table controls | Static traveller rows | Account list and status management |
| Operator accounts | `Workspace.tsx`, `PanelPage` | Table controls | Static operator rows | Verify/activate/deactivate/suspend |
| Registered buses | `Workspace.tsx`, `PanelPage` | None | Static bus table | Platform-wide bus monitoring |
| Routes/schedules | `Workspace.tsx`, `PanelPage` | None | Static table | Platform monitoring |
| Booking monitor | `Workspace.tsx`, `PanelPage` | Table controls | Static bookings | Platform-wide booking view |
| Booking issues | `Workspace.tsx`, `PanelPage` | Table controls | Static issues | Booking intervention operations |
| Complaints | `Workspace.tsx`, `PanelPage` | Table controls | Static complaints | Complaint review and resolution |
| Reports | `Workspace.tsx`, `Reports` | Generate report | Static charts | Platform report queries |

## Shared Operations

### Fetch

Fetch operations should be used for:

- User/session data
- Search results
- Seat state
- Booking records
- Operator-owned records
- Admin monitoring records
- Dashboard and reports

### Submit

Submit operations should be used for:

- Registration
- Login
- Profile updates
- Bus, route and schedule changes
- Fare changes
- Passenger details
- Booking creation
- Seat blocks
- Trip changes
- Complaints
- Status updates

### Delete or Deactivate

The UI shows add/edit/manage concepts, but only backend services can enforce:

- Deactivation instead of deletion
- Upcoming-booking checks
- Operator ownership
- Account authorization
- Atomic status updates
