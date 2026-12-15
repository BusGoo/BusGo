# Phase 5: Bus Operator Complete Workflow

## Operator Flow Summary

```mermaid
flowchart TD
    A[Select Bus Operator role] --> B[Portal login or registration]
    B --> C[Registration]
    C --> D[Pending verification screen]
    D --> E[Back to login]
    B --> F[Login]
    F --> G[Operator dashboard]
    G --> H[Manage profile, fleet, routes and schedules]
    G --> I[Configure seat layout]
    G --> J[View seat availability]
    G --> K[View bookings and passengers]
    G --> L[Cancel or reschedule trips]
    G --> M[View reports]
    G --> N[Exit to Traveller site]
```

## Role Selection

The user first selects Bus Operator in `RoleChooser`. `App.tsx` sets role to operator and page to login.

## Operator Registration

File: `src/components/Workspace.tsx`, `PortalAuth`

The registration fields are:

- Owner name
- Company/travels name
- Email address
- Mobile number
- Business or permit details
- Password
- Confirm password

The registration button changes `mode` to `"pending"`. This is not an API registration.

The pending page displays:

- Company: BlueLine Express
- Application ID: OP-2025-1842
- Status: Pending verification

Backend need: account creation, operator details, pending status and verification workflow.

## Operator Login

The login screen contains email and password.

The login button calls `enter()` and immediately sets the page to dashboard.

There is no credential validation or account-status validation.

Backend need: active, pending, deactivated and suspended account handling.

## Operator Dashboard

File: `src/components/Workspace.tsx`, `Dashboard`

The dashboard contains:

- Total buses
- Upcoming trips
- Total bookings
- Revenue
- Revenue chart
- Seat occupancy
- Recent bookings

All values are hardcoded arrays.

Backend need: operator-scoped statistics and authorized report queries.

## Profile

File: `src/components/Workspace.tsx`, `OperatorProfile`

Fields:

- Owner name
- Company name
- Email
- Mobile number
- Business/permit details

Save Changes and Log Out are not implemented.

## Fleet and Table Pages

File: `src/components/Workspace.tsx`, `PanelPage`

The sidebar page ID is combined with the role:

```tsx
const key = `${role}-${page}`;
const config = panelConfigs[key];
```

Static operator pages include:

- Manage buses
- Manage routes
- Schedules and fares
- Bookings
- Passenger lists
- Cancel/reschedule trips
- Issues and complaints

Add, edit, print and filter buttons are visual controls. Most have no handlers.

Backend need: operator-owned CRUD operations and authorization so one operator cannot modify another operator's resources.

## Seat Layout

File: `src/components/Workspace.tsx`, `SeatWorkspace`

The layout view includes:

- Select bus
- Number of rows
- Seat type
- Seat map
- Selected seats
- Layout summary

The `selected` array is local state. Save and preview buttons do not persist changes.

Backend need: bus layout entity, row/column/seat type data and duplicate-seat validation.

## Trip Seat Availability

The trip view uses the same `SeatWorkspace` component with `mode="trip"`.

It displays:

- Journey date
- Route
- Available, booked and blocked counts
- Seat map

Operator mode allows the seat map to interact even though booked/blocked seat behavior is still hardcoded.

Backend need: trip-specific seat inventory and seat blocking.

## Passenger and Booking Data

Static rows show:

- Booking ID
- Traveller
- Bus
- Journey
- Seats
- Fare
- Status

There is no search, filtering or record update behavior.

## Reports

The Reports component uses static stats and charts.

Generate Report does not produce a file.

## Logout

The sidebar exit button resets React state to Traveller mode. It is the only operator logout behavior.

Backend need: a real session termination and protected API authorization.
