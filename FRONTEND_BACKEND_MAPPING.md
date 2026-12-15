# BusGoReservationSystem: Frontend-Backend Mapping

## Mapping Convention

- **Existing**: visible UI or local state
- **Partial**: UI exists but no persistence or validation
- **Missing**: no frontend implementation
- **Backend-dependent**: data or business action must come from the ASP.NET Core API

## Traveller

| Page | Frontend file | Existing behavior | Required backend |
|---|---|---|---|
| Home/search | `Traveller.tsx` | Default fields and search navigation | Trip search |
| Search results | `Traveller.tsx`, `data.ts` | Static bus array | Trip/operator/bus query |
| Seat selection | `Traveller.tsx` | Local selected-seat array | Seat inventory and locking |
| Passenger details | `Traveller.tsx` | Hardcoded passenger cards | Passenger validation and booking |
| Confirmation | `Traveller.tsx` | Static ticket | Booking response |
| Booking history/detail | `Traveller.tsx`, `data.ts` | Mock records and tabs | Authenticated booking queries |
| Cancellation | `Traveller.tsx` | Modal only | Cancellation/status/refund operations |
| Login/registration/profile | `Traveller.tsx` | Navigation and static fields | Authentication and profile data |

## Operator

| Page | Frontend file | Existing behavior | Required backend |
|---|---|---|---|
| Registration/login | `Workspace.tsx` | Local mode/navigation | Operator account verification/authentication |
| Dashboard/reports | `Workspace.tsx` | Static values/charts | Operator-scoped aggregates |
| Profile | `Workspace.tsx` | Static fields | Profile CRUD |
| Buses/routes/schedules | `Workspace.tsx` | Static tables/buttons | Owned resource CRUD |
| Seat layout/availability | `Workspace.tsx` | Local seat state | Layout and trip seat inventory |
| Bookings/passengers | `Workspace.tsx` | Static rows | Operator-scoped queries |
| Cancel/reschedule | `Workspace.tsx` | Static notice/table | Trip updates and notifications |
| Issues | `Workspace.tsx` | Static table | Complaint submission/tracking |

## Admin

| Page | Frontend file | Existing behavior | Required backend |
|---|---|---|---|
| Login/dashboard | `Workspace.tsx` | Navigation/static aggregates | Authentication and platform aggregates |
| Traveller accounts | `Workspace.tsx` | Static table | Status management |
| Operator accounts | `Workspace.tsx` | Static verification statuses | Verification lifecycle |
| Buses/routes/bookings | `Workspace.tsx` | Static monitoring tables | Platform monitoring queries |
| Booking issues | `Workspace.tsx` | Static issue statuses | System intervention operations |
| Complaints | `Workspace.tsx` | Static table | Resolution workflow |
| Reports | `Workspace.tsx` | Static charts | Report generation |

## Requirements Mapping

The detailed requirement mapping is in `docs/phases/PHASE_09_REQUIREMENTS_MAPPING.md`. The requirements document was located in Downloads and the mapping classifies Traveller, Operator, Admin and NFR requirements against the actual frontend.

## Shared Backend Dependencies

- Authentication and authorization
- Traveller account data
- Operator account and verification data
- Bus and seat layout data
- Route and schedule data
- Trip and fare data
- Passenger and booking data
- Cancellation/status data
- Complaints and resolutions
- Reports and aggregated metrics
