/**
 * TaskSphere - Settings Preferences Controller
 */

const SettingsUI = {
  API_URL_KEY: "tasksphere_api_base_url",

  getApiBaseUrl() {
    return (
      localStorage.getItem(this.API_URL_KEY) ||
      (window.Config && window.Config.API.BASE_URL) ||
      "http://localhost:8000/api/v1"
    );
  },

  setApiBaseUrl(url) {
    const clean = (url || "").trim().replace(/\/+$/, "");
    if (!clean) {
      localStorage.removeItem(this.API_URL_KEY);
      return;
    }
    localStorage.setItem(this.API_URL_KEY, clean);
  },
};

SettingsUI.exportWorkspaceSnapshot = function () {
  const keys = (window.Config && window.Config.STORAGE_KEYS) || {};
  const snapshot = {};
  Object.entries(keys).forEach(([name, storageKey]) => {
    const val = localStorage.getItem(storageKey);
    if (val !== null) snapshot[name] = val;
  });
  return JSON.stringify(snapshot, null, 2);
};

SettingsUI.clearWorkspaceData = function () {
  const keys = (window.Config && window.Config.STORAGE_KEYS) || {};
  Object.values(keys).forEach((storageKey) => localStorage.removeItem(storageKey));
};

if (typeof window !== "undefined") {
  window.SettingsUI = SettingsUI;
}
