/**
 * TaskSphere - Theme Module
 * Handles dark/light theme with system preference and user choice
 */

const Theme = {
  STORAGE_KEY: "tasksphere_theme",

  /**
   * Initialize theme system
   */
  init() {
    // Get saved preference or use system preference
    const savedTheme = localStorage.getItem(this.STORAGE_KEY);

    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      // Use system preference
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      this.setTheme(prefersDark ? "dark" : "light");
    }

    // Listen for system preference changes
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        // Only auto-switch if user hasn't set a preference
        if (!localStorage.getItem(this.STORAGE_KEY)) {
          this.setTheme(e.matches ? "dark" : "light");
        }
      });

    // Setup theme toggle buttons
    this.setupToggle();
  },

  /**
   * Set theme
   * @param {string} theme - 'dark' or 'light'
   */
  setTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    document.documentElement.style.colorScheme = normalized;
    this.updateToggleUI(normalized);
  },

  /**
   * Toggle theme
   */
  toggle() {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "dark";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    this.setTheme(newTheme);
    localStorage.setItem(this.STORAGE_KEY, newTheme);
  },

  /**
   * Get current theme
   */
  getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") || "dark";
  },

  /**
   * Setup toggle button listeners
   */
  setupToggle() {
    const toggles = document.querySelectorAll("[data-theme-toggle]");
    toggles.forEach((toggle) => {
      toggle.addEventListener("click", () => this.toggle());
    });
  },

  /**
   * Update toggle button UI
   */
  updateToggleUI(theme) {
    const toggles = document.querySelectorAll("[data-theme-toggle]");
    toggles.forEach((toggle) => {
      const sunIcon = toggle.querySelector(".icon-sun");
      const moonIcon = toggle.querySelector(".icon-moon");
      if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === "light" ? "none" : "block";
        moonIcon.style.display = theme === "dark" ? "none" : "block";
      }
    });
  },
};

// Make globally available
window.Theme = Theme;
