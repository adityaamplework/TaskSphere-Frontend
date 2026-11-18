# TaskSphere Frontend

A responsive dashboard and AI chat interface for **TaskSphere**, built with semantic HTML5, modular CSS design tokens, and vanilla ES6+ JavaScript modules.

## Backend Integration

By default, the frontend connects to the TaskSphere FastAPI backend at `http://localhost:8000/api/v1` (configurable via `Config.API.BASE_URL` or `localStorage.tasksphere_api_base_url`).

## Running Frontend Unit Tests

Requires Node.js 18+:

```bash
node --test tests/*.test.mjs
```

## Project Structure

- `auth/` — Login, registration, and password reset flows
- `dashboard/` — Overview KPIs, recent tasks, and AI assistant widget
- `tasks/` — Task board with status/priority filtering, sorting, and CSV export
- `employees/` — Employee directory, workload indicators, and skill recommendations
- `users/` & `organizations/` — Role and workspace management views
- `settings/` — Theme toggle, API base URL overrides, and workspace snapshot export
- `assets/js/modules/` — Modular controllers (`auth`, `chatbot`, `tasks-service`, `tasks-ui`, `employees-ui`, `dashboard-ui`, `modal`, `toast`, `theme`, `sidebar`, `form`)
