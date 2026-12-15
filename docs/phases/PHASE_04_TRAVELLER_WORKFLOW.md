# Phase 4: Traveller Complete Workflow

## Traveller Flow Summary

The Traveller flow is an in-memory UI prototype:

```mermaid
flowchart TD
    A[Open website] --> B[Traveller Header and Home]
    B --> C[Enter or default search values]
    C --> D[Search buses]
    D --> E[SearchResults with static bus array]
    E --> F[Select seats]
    F --> G[Seat selection state]
    G --> H[Passenger details UI]
    H --> I[Proceed to booking]
    I --> J[Static confirmation]
    J --> K[My bookings]
    K --> L[Booking details]
    L --> M[Cancellation modal]
```

## Home Page

File: `src/components/Traveller.tsx`, `Home`

The home page displays:

- Hero image and text
- A default search panel
- Popular routes
- Benefits
- Footer

The Search button calls `navigate("search")`. It does not collect or transmit values.

## Search

File: `src/components/Traveller.tsx`, `SearchBar`

The search fields are rendered through `Field`. They use default values:

- From: Bengaluru
- To: Chennai
- Journey date: 28 Jun 2025

`Field` uses `defaultValue`, not controlled React state:

```tsx
<input type={type} placeholder={placeholder} defaultValue={value} />
```

The search button executes `onSearch`. On the Home page, it navigates to `"search"`. The Search Results page also passes an empty function, so modifying or submitting the compact search has no behavior.

Backend need: source, destination and journey date must be sent to a search operation. The backend should return matching trips and availability.

## Search Results

File: `src/components/Traveller.tsx`, `SearchResults`

Results come from `src/data.ts`:

```ts
export const busResults = [...]
```

The page does not fetch results. Each card displays:

- Operator
- Bus number
- Bus type
- Departure
- Arrival
- Duration
- Amenities
- Seats
- Fare

Selecting seats navigates to `"seats"`.

Backend need: trip records, route data, operator data, bus data, real-time seat counts and fares.

## Seat Selection

File: `src/components/Traveller.tsx`, `SeatMap` and `Seats`

The 24-seat map is generated at runtime:

```tsx
Array.from({ length: 24 }, (_, i) =>
  `${String.fromCharCode(65 + Math.floor(i / 4))}${(i % 4) + 1}`
)
```

Booked seats are hardcoded:

- A1
- B3
- C2
- E4

Blocked seat:

- D1

The `selected` array is React state:

```tsx
const [selected, setSelected] = useState(["A3", "A4"]);
```

Clicking an available seat adds or removes it. The total is calculated as `selected.length * 980`.

Backend need: actual trip seat inventory, atomic seat locking, booked and blocked seat status, fare and selected-seat validation.

## Passenger Details

File: `src/components/Traveller.tsx`, `Passengers`

The page creates two hardcoded passenger cards for seats A3 and A4.

Each card exposes:

- Full name
- Age
- Gender

There is no controlled state, form element, submit handler or validation.

The proceed button only calls `navigate("confirmation")`.

Backend need: passenger identity information, seat-to-passenger mapping, field validation and booking ownership.

## Confirmation

File: `src/components/Traveller.tsx`, `Confirmation`

This page is entirely static. It displays:

- Success icon
- Journey
- Passenger summary
- Seats
- Bus
- Booking ID
- Boarding note
- Fare

It does not receive a booking response from a backend.

## Booking History

File: `src/components/Traveller.tsx`, `MyBookings`

The `tab` state changes filters locally. Booking records come from `src/data.ts`.

The booking statuses are:

- Confirmed
- Completed
- Cancelled

Backend need: paginated booking history scoped to the logged-in Traveller.

## Booking Details and Cancellation

File: `src/components/Traveller.tsx`, `BookingDetail`

The detail screen displays static journey and passenger data.

Clicking Cancel Booking opens a modal. `Keep booking` and `Yes, cancel booking` both close the modal. They do not update status or call a backend.

Backend need: cancellation rules, status change, refund rules, authorization and atomic update.

## Registration and Login

File: `src/components/Traveller.tsx`, `Auth`

Registration fields:

- Full name
- Email
- Mobile number
- Password
- Confirm password

Login fields:

- Email or username
- Password

There is no form submission or authentication API. The registration button navigates to login. The login button navigates to profile.

Backend need: account creation, password hashing, login, logout, token or cookie session and role authorization.

## Profile

File: `src/components/Traveller.tsx`, `Profile`

The profile is static:

- Maya Kapoor
- Maya email
- Mobile number
- Password fields
- Save and log out buttons

The save and log out buttons have no handlers.

Missing logout: it is not actually implemented even though requirements expect it.
