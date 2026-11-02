/**
 * TaskSphere - Configuration
 */

const getStoredBaseUrl = () => {
  try {
    return typeof localStorage !== "undefined"
      ? localStorage.getItem("tasksphere_api_base_url")
      : null;
  } catch {
    return null;
  }
};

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
    TASKS_DATA: "tasksphere_tasks_data",
    EMPLOYEES_DATA: "tasksphere_employees_data",
  },

  // Backend REST & Agent API Endpoints
  API: {
    BASE_URL: getStoredBaseUrl() || "http://localhost:8000/api/v1",
    TIMEOUT: 15000,
    CHAT: "/chat",
    CHAT_STREAM: "/chat/stream",
    USERS: "/users",
    TASKS: "/tasks",
    EMPLOYEES: "/employees",
    STATS: "/stats",
    HEALTH: "/health",
  },

  // Session settings
  SESSION: {
    EXPIRY_HOURS: 24,
    CHECK_INTERVAL: 60000,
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

const API_CONFIG = {
  FULL_BASE_URL: Config.API.BASE_URL,
  TIMEOUT: Config.API.TIMEOUT,
  ENDPOINTS: Config.API,
};

if (typeof window !== "undefined") {
  window.Config = Config;
  window.API_CONFIG = API_CONFIG;
}
