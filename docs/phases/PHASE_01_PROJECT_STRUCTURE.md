# Phase 1: Project Structure and Technology Analysis

## Project Introduction

BusGoReservationSystem is a React prototype for a bus reservation platform. The current frontend demonstrates the Traveller, Bus Operator, and Admin experiences, but it has no backend, database, API integration, persistent authentication, or persistent booking storage.

## Technology Stack

- React 19
- React DOM 19
- TypeScript 5.7
- Vite 8
- Tailwind CSS v4
- Lucide React 1.89
- oxfmt
- npm / package-lock.json

The exact dependencies and scripts are declared in `package.json`.

## Languages

- TSX for React components
- TypeScript for component logic and types
- CSS for global styling
- HTML for the Vite entry document
- JSON for configuration and dependency metadata

## Folder Structure

```text
BusGoReservationSystem/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.tsx
│   ├── data.ts
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── public/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Important Files

### `index.html`

Provides the browser document and `<div id="root"></div>`, where React mounts. It also loads `/src/main.tsx`.

### `src/main.tsx`

This is the React startup file. It imports global CSS and renders `App` inside `React.StrictMode`.

```tsx
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### `src/App.tsx`

Acts as the application controller and temporary router. It maintains:

- `role`: traveller, operator or admin
- `page`: the currently displayed page
- `roleChooser`: whether the role-selection modal is open

It also provides `navigate()` and `chooseRole()` and conditionally renders the page components.

### `src/components/Traveller.tsx`

Contains the Traveller header, home page, search, seats, passenger entry, confirmation, bookings, profile and authentication screens.

### `src/components/Workspace.tsx`

Contains operator/admin authentication, dashboards, tables, charts, reports, profile, seat layout and management pages.

### `src/components/ui.tsx`

Contains reusable components:

- `Button`
- `Badge`
- `Field`
- `SelectField`
- `Logo`
- `InfoRows`
- `Modal`

### `src/data.ts`

Contains mock bus records, booking records, role types and operator/admin navigation labels.

### `src/index.css`

Contains global variables, reset rules and custom CSS for the complete application.

## Component Communication

The common communication pattern is:

1. `App.tsx` chooses the role and page.
2. `navigate()` updates the React `page` state.
3. `App.tsx` renders the corresponding component.
4. A child page receives `navigate` through props.
5. Child controls call `navigate(...)` to return control to `App.tsx`.

Example:

```tsx
<SearchResults navigate={navigate} />
```

## Navigation

The application does not use React Router. Page changes do not change the browser URL. They are implemented as conditional JSX rendering driven by React state in `App.tsx`.

## Mock Data and Persistence

Confirmed current behavior:

- No API calls
- No backend
- No database
- No localStorage
- No sessionStorage
- No authentication tokens
- No persistent user accounts
- No persistent bookings
- Mock values are stored in components or `src/data.ts`
- State is reset by a full browser refresh

## Backend Understanding Priority

Backend development should use `src/App.tsx`, `src/components/Traveller.tsx`, `src/components/Workspace.tsx`, `src/data.ts` and `src/index.css` as frontend reference sources.
