/**
 * TaskSphere - Configuration
 */

const Config = {
  // Application
  APP_NAME: "TaskSphere",
  APP_VERSION: "1.0.0",

  // Storage Keys
  STORAGE_KEYS: {
    USERS: "tasksphere_users",
    ORGANIZATIONS: "tasksphere_organizations",
    CURRENT_USER: "tasksphere_current_user",
    SESSION: "tasksphere_session",
    REMEMBER: "tasksphere_remember",
    THEME: "tasksphere_theme",
    CHAT_HISTORY: "tasksphere_chat_history",
    MASTER_DATA: "tasksphere_master_data",
  },

  // API Endpoints (for future backend integration)
  API: {
    BASE_URL: "http://localhost:8000/api/v1",
    CHAT: "/chat",
    USERS: "/users",
    TASKS: "/tasks",
    EMPLOYEES: "/employees",
  },

  // Session settings
  SESSION: {
    EXPIRY_HOURS: 24,
    CHECK_INTERVAL: 60000, // 1 minute
  },

  // Password requirements
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL: false,
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
  },
};

// Freeze to prevent modifications
Object.freeze(Config);
Object.freeze(Config.STORAGE_KEYS);
Object.freeze(Config.API);
Object.freeze(Config.SESSION);
Object.freeze(Config.PASSWORD);
Object.freeze(Config.PAGINATION);
