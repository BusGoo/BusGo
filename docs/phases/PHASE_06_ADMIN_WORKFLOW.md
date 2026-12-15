# Phase 6: Admin Complete Workflow

## Admin Flow Summary

```mermaid
flowchart TD
    A[Select Platform Admin role] --> B[Admin login screen]
    B --> C[Enter credentials]
    C --> D[Admin dashboard]
    D --> E[Manage traveller accounts]
    D --> F[Verify and manage operators]
    D --> G[Monitor buses]
    D --> H[Monitor routes and schedules]
    D --> I[Monitor bookings]
    D --> J[Handle booking issues]
    D --> K[Handle complaints]
    D --> L[Generate system reports]
    D --> M[Exit to Traveller site]
```

## Role Selection and Login

`RoleChooser` can set role to admin. `App.tsx` sets page to login and renders `PortalAuth`.

The admin login displays:

- Admin email or username
- Password

The login button immediately enters the dashboard. It does not validate credentials.

## Admin Dashboard

The dashboard shows:

- Travellers
- Bus operators
- Registered buses
- Total bookings
- Platform activity chart
- Operator status
- Recent platform activity

The values are hardcoded.

## Traveller Account Monitoring

The `admin-travellers` panel shows names, email addresses, mobile numbers, registration dates and status.

There is no activation or deactivation handler.

Backend need: account list, status retrieval and status update operations with authorization.

## Operator Verification

The `admin-operators` panel shows:

- Company
- Owner
- Email
- Registration date
- Verification status

Example statuses:

- Verified
- Pending
- Suspended

The More button is a visual control only. It does not update status.

Backend need: verification, activation, deactivation and suspension operations.

## Registered Buses

The `admin-buses` panel is read-only in the UI. It displays bus number, type, capacity, operator and amenities.

Backend need: platform-wide bus monitoring and operator relationship data.

## Routes and Schedules

The `admin-routes` panel displays route, bus, operator, departure, operating days and fare.

The UI description explicitly says the view is read-only.

Backend need: system-wide monitoring and filtering.

## Booking Monitoring

The `admin-bookings` panel displays:

- Booking ID
- Traveller
- Operator
- Route
- Journey
- Fare
- Status

There is no booking status update action on this page.

## System-Level Booking Issues

The `admin-issues` panel shows:

- Duplicate booking
- Technical error
- Inventory mismatch

It displays status values such as Open, In progress and Resolved.

Backend need: intervention records and atomic system-level booking/status updates.

## Complaints

The `admin-complaints` panel shows complaint IDs, submitters, roles, titles, dates and statuses.

No reply, resolution or close controls are implemented.

Backend need: complaint retrieval, status updates and resolution history.

## Reports

The Admin Reports component displays static:

- Total bookings
- Cancelled bookings
- Operators
- Occupancy
- Monthly bookings
- Operator activity

Generate Report does not create or download a report.

## Logout

The workspace Back to traveller site action is local state reset. There is no secure server logout.
