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

if (typeof window !== "undefined") {
  window.SettingsUI = SettingsUI;
}
