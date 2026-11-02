/**
 * TaskSphere - Main Application
 */

const App = {
  /**
   * Initialize application
   */
  init() {
    // Initialize theme first (on all pages)
    if (typeof Theme !== "undefined") Theme.init();

    // Check if on dashboard/app pages (not auth pages)
    const path = window.location.pathname;
    const isAppPage =
      path.includes("/dashboard") ||
      path.includes("/tasks") ||
      path.includes("/employees") ||
      path.includes("/users") ||
      path.includes("/settings") ||
      path.includes("/organizations");

    if (isAppPage) {
      if (!Auth.requireAuth()) return;
      this.initDashboard();
    }

    // Initialize modules
    if (typeof Sidebar !== "undefined") Sidebar.init();
    if (typeof Chatbot !== "undefined") Chatbot.init();

    // Restore states
    if (typeof Sidebar !== "undefined") Sidebar.restoreState();

    // Setup logout and global shortcuts
    this.setupLogout();
    this.setupShortcuts();
  },

  setupShortcuts() {
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        const searchInput = document.querySelector(".header-search-input");
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      }
    });
  },

  /**
   * Initialize dashboard specific features
   */
  initDashboard() {
    const user = Auth.getCurrentUser();
    if (!user) return;

    // Update user info in UI
    this.updateUserInfo(user);

    // Setup account dropdown & backend health indicator
    this.setupAccountDropdown();
    this.checkBackendHealth();
  },

  async checkBackendHealth() {
    const dot = document.getElementById("apiStatusDot");
    if (!dot || !window.Config) return;
    try {
      const res = await fetch(`${window.Config.API.BASE_URL}${window.Config.API.HEALTH}`);
      dot.classList.toggle("online", res.ok);
      dot.classList.toggle("offline", !res.ok);
    } catch {
      dot.classList.add("offline");
      dot.classList.remove("online");
    }
  },

  /**
   * Update user information in dashboard
   */
  updateUserInfo(user) {
    // Avatar
    const avatar = document.getElementById("userAvatar");
    if (avatar) {
      avatar.textContent = Utils.getInitials(user.name);
    }

    // Name
    const userName = document.getElementById("userName");
    if (userName) {
      userName.textContent = user.name;
    }

    // Welcome name
    const welcomeName = document.getElementById("welcomeName");
    if (welcomeName) {
      welcomeName.textContent = user.name.split(" ")[0];
    }

    // Role
    const userRole = document.getElementById("userRole");
    if (userRole) {
      userRole.textContent =
        user.role.charAt(0).toUpperCase() + user.role.slice(1);
    }

    // Email
    const userEmail = document.getElementById("userEmail");
    if (userEmail) {
      userEmail.textContent = user.email;
    }
  },

  /**
   * Setup logout handlers
   */
  setupLogout() {
    const logoutBtns = document.querySelectorAll("#logoutBtn, #headerLogout");
    logoutBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        Auth.logout();
      });
    });
  },

  /**
   * Setup account dropdown
   */
  setupAccountDropdown() {
    const dropdown = document.getElementById("accountDropdown");
    const trigger = document.getElementById("accountTrigger");

    if (!dropdown || !trigger) return;

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
      }
    });

    // Close on escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
      }
    });
  },
};

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

// Make available globally
window.App = App;
