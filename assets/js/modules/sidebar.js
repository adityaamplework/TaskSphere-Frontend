/**
 * TaskSphere - Sidebar Module
 */

const Sidebar = {
  sidebar: null,
  overlay: null,
  toggle: null,

  /**
   * Initialize sidebar
   */
  init() {
    this.sidebar = document.getElementById("sidebar");
    this.overlay = document.getElementById("sidebarOverlay");
    this.toggle = document.getElementById("sidebarToggle");

    if (!this.sidebar) return;

    // Toggle button
    if (this.toggle) {
      this.toggle.addEventListener("click", () => this.toggleSidebar());
    }

    // Overlay click
    if (this.overlay) {
      this.overlay.addEventListener("click", () => this.closeSidebar());
    }

    // Set active menu based on current page
    this.setActiveMenu();

    // Handle resize
    window.addEventListener(
      "resize",
      Utils.debounce(() => {
        if (window.innerWidth > 768) {
          this.sidebar.classList.remove("open");
          if (this.overlay) this.overlay.classList.remove("active");
        }
      }, 100)
    );

    // Keyboard accessibility
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.sidebar.classList.contains("open")) {
        this.closeSidebar();
      }
    });
  },

  /**
   * Toggle sidebar
   */
  toggleSidebar() {
    if (window.innerWidth <= 768) {
      // Mobile: toggle open class
      this.sidebar.classList.toggle("open");
      if (this.overlay) {
        this.overlay.style.display = this.sidebar.classList.contains("open")
          ? "block"
          : "none";
        this.overlay.style.opacity = this.sidebar.classList.contains("open")
          ? "1"
          : "0";
      }
    } else {
      // Desktop: toggle collapsed class
      this.sidebar.classList.toggle("collapsed");
      // Save preference
      localStorage.setItem(
        "sidebar_collapsed",
        this.sidebar.classList.contains("collapsed")
      );
    }
  },

  /**
   * Close sidebar (mobile)
   */
  closeSidebar() {
    this.sidebar.classList.remove("open");
    if (this.overlay) {
      this.overlay.style.opacity = "0";
      setTimeout(() => {
        this.overlay.style.display = "none";
      }, 250);
    }
  },

  /**
   * Set active menu item based on current URL
   */
  setActiveMenu() {
    const currentPath = window.location.pathname;
    const menuLinks = this.sidebar.querySelectorAll(".sidebar-menu-link");

    menuLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href && currentPath.includes(href.replace(".html", ""))) {
        link.classList.add("active");
      }
    });

    // Default to dashboard if no match and on dashboard
    if (
      currentPath.includes("dashboard/index") ||
      currentPath.endsWith("/dashboard") ||
      currentPath.endsWith("dashboard/")
    ) {
      const dashLink =
        this.sidebar.querySelector('a[href="/dashboard"]') ||
        this.sidebar.querySelector('a[href="index.html"]');
      if (dashLink) dashLink.classList.add("active");
    }
  },

  /**
   * Restore collapsed state
   */
  restoreState() {
    const collapsed = localStorage.getItem("sidebar_collapsed") === "true";
    if (collapsed && window.innerWidth > 768) {
      this.sidebar.classList.add("collapsed");
    }
  },
};

// Make available globally
window.Sidebar = Sidebar;
