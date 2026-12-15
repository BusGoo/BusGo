# Phase 2: Application Entry Point and Startup Process

## Browser Startup

The application starts through the browser and Vite:

1. The browser opens `index.html`.
2. Vite resolves the module `/src/main.tsx`.
3. `main.tsx` imports React DOM, `App.tsx` and `index.css`.
4. React finds the element with `id="root"`.
5. React mounts `App` into that element.

Relevant file: `index.html`, lines 7-10.

## The `main.tsx` File

`src/main.tsx` imports React and React DOM, creates the root and renders `App`.

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

The exclamation mark in `getElementById('root')!` tells TypeScript that the element is expected to exist.

## React Strict Mode

`React.StrictMode` activates additional development-only checks. It can cause React effects and some development behaviors to execute extra times.

It does not create authentication or page-state sessions.

## Vite Configuration

`vite.config.ts`:

- Enables React
- Enables Tailwind CSS
- Sets host `0.0.0.0`
- Uses port `8443` by default
- Creates the alias `@` for `src`
- Loads Figma Make plugins

The server section uses:

```ts
port: parseInt(process.env.PORT || '8443'),
```

The earlier actual development server was observed at port `8443`.

## Package Scripts

- `npm run dev`: Start the development server
- `npm run build`: Create a production build
- `npm run preview`: Preview the production build
- `npm run format`: Format files with oxfmt

## Initial Application State

In `src/App.tsx`, initial state is:

```tsx
const [role, setRole] = useState<Role>("traveller");
const [page, setPage] = useState<Page>("home");
const [roleChooser, setRoleChooser] = useState(false);
```

Therefore, opening or refreshing the site normally starts on the Traveller Home page.

## Startup Without a Backend

No startup request is made to an API.

The initial experience is assembled entirely from:

- React component code
- Static mock arrays
- Local component state
- The `index.css` stylesheet
- `busgo-hero.png`
