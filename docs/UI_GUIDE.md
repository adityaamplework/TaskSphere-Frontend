# TaskSphere UI & Theme Architecture

## Design Tokens (`assets/css/variables.css`)
- Supports `[data-theme="dark"]` (default) and `[data-theme="light"]`
- Semantic status colors: `--success`, `--warning`, `--error`, `--info`
- Responsive breakpoints handled in `assets/css/responsive.css`

## Reusable Modules
- `Modal`: Accessible modal open/close with `Escape` and backdrop dismissal
- `Toast`: Non-blocking status notifications (`Toast.success`, `Toast.error`)
- `Chatbot`: Persistent `session_id` chat widget with fullscreen toggle, quick suggestion chips, and XSS escaping
