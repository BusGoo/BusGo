# Phase 10: Frontend-Backend Integration Concepts

## API

An API, or Application Programming Interface, is a formal way for separate software systems to exchange operations and data.

In this project, an ASP.NET Core Web API could provide bus, route, schedule, seat, booking and account operations to the React frontend.

## REST API

REST is a style for HTTP APIs that generally maps resources and actions to URL paths and HTTP methods.

Examples of future resource categories:

- Users
- Operators
- Buses
- Routes
- Schedules
- Trips
- Seats
- Bookings
- Complaints
- Reports

No REST endpoints exist in the current frontend.

## HTTP Request

An HTTP request contains:

- Method
- URL
- Optional headers
- Optional JSON body

The frontend would later send one with `fetch` or a client library.

## HTTP Response

An HTTP response contains:

- Status code
- Headers
- Optional response body

Examples:

- `200`: success
- `201`: created
- `400`: invalid input
- `401`: not authenticated
- `403`: not authorized
- `404`: record not found
- `409`: conflict such as seat already booked
- `500`: server failure

## JSON

JSON is a text format for structured data.

For example, a future search result could conceptually contain:

```json
{
  "tripId": "TRIP-100",
  "operatorName": "BlueLine Express",
  "departureTime": "07:30",
  "availableSeats": 18,
  "fare": 980
}
```

This project should not use this JSON as a real implementation contract until the backend team defines it.

## HTTP Methods

- `GET`: retrieve data
- `POST`: create or submit
- `PUT` or `PATCH`: update
- `DELETE`: remove or deactivate

## Existing Bus Search Integration Plan

Current UI:

1. `SearchBar` displays source, destination and date.
2. The button calls `navigate("search")`.

Future integration would conceptually require:

1. Store source, destination and date in React state or a form object.
2. Validate the values.
3. Disable or show loading on the search button.
4. Send a GET request or POST search request.
5. Receive matching trips.
6. Store them in React state.
7. Replace static `busResults` rendering with state data.
8. Show empty, loading and error states.

## API Service Module

The current project has no `src/services` folder or API service module.

A future frontend could add an isolated module that:

- Defines base URL configuration
- Sends HTTP requests
- Parses JSON
- Handles common errors
- Sends authentication credentials

This would require frontend changes, but the request is not asking to implement it.

## Authentication

The ASP.NET Core backend would authenticate users and authorize protected operations.

The frontend should:

- Send login credentials
- Store a secure session or token according to the chosen architecture
- Include the token or authenticated cookie with protected requests
- React to `401` and `403`
- Use role and page logic only for UI; never as security alone

The backend must enforce role permissions independently.

## Loading and Error States

Future integrations should have:

- Loading state while requests run
- Error message for failed requests
- Empty state for no results
- Success state for booking or update operations
- Disabled actions while an operation is pending

The current frontend has none of these for API operations.
