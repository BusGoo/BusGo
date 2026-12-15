# Phase 7: Component Communication and Data Flow

## React Components

A React component is a reusable JavaScript/TypeScript function that returns JSX. The JSX describes what React should display.

The application is divided into:

- `App.tsx`: role and page controller
- `Traveller.tsx`: Traveller pages
- `Workspace.tsx`: operator/admin pages
- `ui.tsx`: reusable controls
- `data.ts`: static data and navigation definitions

## Props

Props are values passed from a parent component to a child component.

Example:

```tsx
<SearchResults navigate={navigate} />
```

Here, `navigate` is passed into `SearchResults`.

Inside `Traveller.tsx`:

```tsx
export function SearchResults({ navigate }: { navigate: Navigate }) {
```

The child can call `navigate("seats")`, but it cannot directly change `page` in `App.tsx` because `navigate` is a function prop.

## State

State is local memory for a component. When state changes, React redraws the component.

Examples:

- `page` in `App.tsx`
- `role` in `App.tsx`
- `roleChooser` in `App.tsx`
- `menu` in `TravellerHeader`
- `selected` in `Seats`
- `tab` in `MyBookings`
- `modal` in `BookingDetail`
- `mode` in `PortalAuth`

Example:

```tsx
const [selected, setSelected] = useState(["A3", "A4"]);
```

The initial value is `["A3", "A4"]`. `setSelected` updates it.

```tsx
setSelected((seats) =>
  seats.includes(seat)
    ? seats.filter((item) => item !== seat)
    : [...seats, seat],
);
```

This functional update reads the latest state and returns a new array.

## Events

An event is a user action such as a click or text entry.

The current controls use `onClick` extensively:

```tsx
<Button onClick={() => navigate("search")}>Search buses</Button>
```

There are no real form `onSubmit` handlers in the current booking or authentication components.

## Controlled and Uncontrolled Inputs

Most inputs in this frontend are uncontrolled.

`Field` uses `defaultValue`:

```tsx
<input type={type} placeholder={placeholder} defaultValue={value} />
```

This means the browser stores the entered text, while React does not immediately store it in state.

To integrate a backend later, these fields would usually become controlled inputs or use a form library.

## Search Data Flow

Current search flow:

1. `Home` renders `SearchBar`.
2. `SearchBar` renders source, destination and date fields.
3. Fields receive default values.
4. Search button calls `onSearch`.
5. `onSearch` calls `navigate("search")`.
6. `App.tsx` changes `page` to search.
7. `SearchResults` renders static `busResults`.

No source, destination or date value is stored or sent.

Backend search flow should later be:

1. Collect source, destination and date.
2. Validate the values.
3. Call an API with those values.
4. Receive matching trips.
5. Store the result in state.
6. Render the result list.

## Seat Selection Data Flow

Current seat flow:

1. `Seats` initializes `selected` with A3 and A4.
2. `SeatMap` receives `selected` and `onToggle`.
3. The user clicks a seat.
4. `onToggle(seat)` calls `setSelected`.
5. React recalculates the seat classes.
6. The fare total recalculates from `selected.length`.

The data exists only in component memory.

## Passenger and Booking Data Flow

Current passenger flow:

1. `Passengers` renders cards for A3 and A4.
2. Each `Field` is visually rendered.
3. The passenger name and age are not stored in React state.
4. Proceed calls `navigate("confirmation")`.
5. `Confirmation` displays hardcoded passenger and ticket values.

No booking object is created.

## Login Data Flow

Traveller login:

1. `Auth` renders email/username and password fields.
2. Login button calls `navigate("profile")`.
3. `App.tsx` changes `page` to profile.

Operator/admin login:

1. `PortalAuth` renders credentials.
2. Login button calls `enter()`.
3. `App.tsx` sets page to dashboard.

No credentials are checked.

## Cancellation Data Flow

Current cancellation:

1. `BookingDetail` sets `modal` to true.
2. `Modal` receives title, text and close function.
3. Both modal buttons call `setModal(false)`.
4. Booking status remains Confirmed.

No cancellation request or status update occurs.

## Static Arrays

`src/data.ts` exports:

- `busResults`
- `bookings`
- `operatorNav`
- `adminNav`

`Workspace.tsx` also contains `panelConfigs`, which is a large static mapping of page IDs to table data.

The frontend does not contain an API service module.
