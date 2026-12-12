# TaskFlow frontend

React + Vite task management frontend.

## Run it

1. Open this folder in VS Code.
2. Open Terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the Local URL printed by Vite (for example, http://localhost:5173).

## Included pages

- `/login` - demo sign in
- `/register` - demo registration
- `/dashboard` - overview cards and recent tasks
- `/tasks` - add, search, filter, update status, and delete tasks

## Important

This is a frontend demo. Login and tasks are saved in the browser's localStorage. It does not yet call MongoDB or the Express backend. `src/services/api.js` is a prepared Axios client for later backend integration.
