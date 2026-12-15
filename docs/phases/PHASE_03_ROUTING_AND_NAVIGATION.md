# Phase 3: Routing and Navigation

## Navigation Model

This application does not use a router package such as React Router. Routing is implemented by:

1. The `role` state.
2. The `page` state.
3. Conditional JSX returns in `src/App.tsx`.
4. Props passed from `App.tsx` to page components.

The current URL stays the same because no URL, history API or route-link package is used.

## Main State

`src/App.tsx` begins with:

```tsx
const [role, setRole] = useState<Role>("traveller");
const [page, setPage] = useState<Page>("home");
const [roleChooser, setRoleChooser] = useState(false);
```

- `role` decides which application area is displayed.
- `page` decides which screen is displayed.
- `roleChooser` decides whether the modal is open.

## `navigate()`

The `navigate()` function changes `page` and scrolls to the top:

```tsx
const navigate = (nextPage: Page) => {
  setPage(nextPage);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
```

It does not send an HTTP request.

## Role Selection

The Traveller header contains an `Operator / Admin` button. It sets `roleChooser` to `true`.

`RoleChooser` receives `chooseRole` and offers:

- `operator`
- `admin`

Choosing a role sets:

```tsx
setRole(nextRole);
setPage("login");
setRoleChooser(false);
```

Then `App.tsx` renders `PortalAuth`.

## Portal Authentication

If the role is not Traveller and `page` is `login`, `App.tsx` renders `PortalAuth`.

Its login button calls `enter()`:

```tsx
enter={() => setPage("dashboard")}
```

This is an immediate in-memory screen change. It does not verify entered credentials.

## Workspace Rendering

If the role is operator or admin and the page is not login:

```tsx
<Workspace role={role} page={page} setPage={navigate} exit={exit} />
```

`Workspace` provides an operator/admin sidebar. Clicking a sidebar item calls `setPage(id)`.

`PanelPage` then maps the selected ID to:

- `Dashboard`
- `SeatWorkspace`
- `Reports`
- `OperatorProfile`
- Static management panel configuration

## Traveller Page Rendering

For a Traveller, `App.tsx` uses a chain of conditions:

- `home`
- `search`
- `seats`
- `passengers`
- `confirmation`
- `bookings`
- `booking-detail`
- `login` or `register`
- unknown page: profile

## Header Visibility

The Traveller header is hidden on:

- Login
- Registration

The portal and authentication views have their own headers or branding areas.

## Exiting a Workspace

The operator/admin exit action sets:

```tsx
setRole("traveller");
setPage("home");
```

This is a local state reset, not a server logout.

## Navigation Limitations

- No browser address route
- No browser back/forward handling based on application pages
- No route guards
- No authenticated session
- No role authorization
- No deep linking
- No 404 route
- Refresh returns to initial Traveller Home state
