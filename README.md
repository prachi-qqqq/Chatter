# Chatter Frontend

Responsive single-page chat application built with React, TypeScript, Tailwind CSS, Zustand, and Socket.io.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Build production bundle to `dist/` |
| `npm run start` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests (Vitest) |
| `npm run cypress:open` | Open Cypress test runner |
| `npm run cypress:run` | Run Cypress tests headlessly |

## Project Structure

```
src/
  pages/       # Route components (Login, Home, Chat, Profile)
  shared/      # Layout components (Header, Sidebar, ChatWindow, ProfileModal)
  ui/          # Reusable atoms (Avatar, IconButton, MessageBubble, etc.)
  store/       # Zustand global state
  services/    # API client (axios) and socket.io client
  test/        # Unit tests
cypress/
  e2e/         # End-to-end tests
```

## Environment Variables

See [ENV.md](ENV.md) for detailed documentation.

## Authentication

The app uses **Google OAuth**. Clicking the Google button redirects to the backend `/auth/google` endpoint. After OAuth completes, the backend sets a session cookie. All subsequent API calls include this cookie (`credentials: 'include'`).

## WebSocket (Socket.io)

The Socket.io client connects with cookies for authentication and auto-reconnects with exponential backoff.

## Dark Mode

Theme toggle switches between light and dark classes on the root element. Tailwind's `darkMode: 'class'` strategy is used.

## Docker

```bash
docker build -t chatter-frontend .
docker run -p 8080:80 chatter-frontend
```

## Testing

- **Unit tests**: `npm run test` (Vitest + React Testing Library)
- **E2E tests**: `npm run cypress:open` or `npm run cypress:run`

## License

MIT
