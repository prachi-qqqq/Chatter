# Environment Variables

The app uses the following environment variables. Create a `.env` file (or `.env.local`) at project root.

| Variable         | Description                                | Default |
|------------------|--------------------------------------------|---------|
| `VITE_API_URL`   | Backend API base URL (e.g. `http://localhost:3000`) | `/` |
| `VITE_SOCKET_URL`| Socket.io server URL (if different from API) | Same as `VITE_API_URL` |

Example `.env`:

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

These variables are embedded at build time. For production builds set them before running `npm run build`.
