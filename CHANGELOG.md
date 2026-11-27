# Changelog

## [1.2.0] - 2026-12-01
### Added
- Fullscreen chatbot mode, suggestion chips, and backend history sync
- Modular `TasksService`, `TasksUI`, `EmployeesUI`, `DashboardUI`, `SettingsUI`, `UsersUI`, `OrgsUI`, `Modal`, and `Toast` modules
- CSV export for filtered task lists and overdue task indicators
- Live backend health indicator in header and `Ctrl+K` quick search shortcut
- Node-based unit tests (`tests/frontend-utils.test.mjs`, `tests/validation.test.mjs`)

### Fixed
- Unified `Config` and `API_CONFIG` exports for `api.js`
- XSS escaping on user chat messages and safe invalid-date formatting
- Accessibility improvements (`aria-label`, `focus-visible` outlines, responsive tables)
