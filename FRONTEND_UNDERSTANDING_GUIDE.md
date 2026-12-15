# BusGoReservationSystem: Frontend Understanding Guide

## Introduction

This project is a React 19 + TypeScript frontend prototype for BusGo reservation workflows. It demonstrates Traveller, Bus Operator and Admin experiences. It does not contain a real backend or persistent data.

## Technology

- React and React DOM
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Custom CSS
- Figma Make plugins

## Entry Point

`index.html` loads `src/main.tsx`. `main.tsx` creates the React root and renders `App.tsx`. `App.tsx` controls role and page state.

## Architecture

- `src/App.tsx`: role/page controller
- `src/components/Traveller.tsx`: Traveller pages
- `src/components/Workspace.tsx`: operator/admin pages
- `src/components/ui.tsx`: shared UI controls
- `src/data.ts`: mock data and navigation
- `src/index.css`: global styles

## Navigation

The app uses React state rather than React Router. `navigate()` updates `page`, and `App.tsx` conditionally renders components. The browser URL does not change.

## Traveller Workflow

The Traveller can view Home, search a hardcoded bus list, select seats locally, enter passenger UI fields, proceed to a static confirmation, view mock booking history, open mock booking details and open a cancellation modal.

There is no real account persistence, booking submission or API response.

## Operator Workflow

The Operator can open portal authentication, see a pending registration state, enter a dashboard, profile and management tables, configure a local seat layout and view static reports.

## Admin Workflow

The Admin can open a portal login, enter a dashboard and view static traveller, operator, bus, route, booking, complaint and report panels.

## Data Flow

Props pass navigation functions and values into child components. `useState` stores local state. Search values and form values are mostly uncontrolled or hardcoded. Arrays use `.map()` to render repeated cards and table rows.

## Missing Backend Integration

The project contains no fetch or axios calls, API service module, local storage, session storage, authentication service or database integration.
