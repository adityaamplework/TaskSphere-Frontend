/**
 * TaskSphere - Toast Notification Module
 */

const Toast = {
  container: null,

  ensureContainer() {
    if (this.container && document.body.contains(this.container)) {
      return this.container;
    }
    const el = document.createElement("div");
    el.id = "toastContainer";
    el.className = "toast-container";
    document.body.appendChild(el);
    this.container = el;
    return el;
  },

  show(message, type = "info", duration = 3500) {
    const container = this.ensureContainer();
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", "status");
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("visible"));

    setTimeout(() => {
      toast.classList.remove("visible");
      setTimeout(() => toast.remove(), 250);
    }, duration);
  },

  success(msg, duration) {
    this.show(msg, "success", duration);
  },

  error(msg, duration) {
    this.show(msg, "error", duration);
  },
};

if (typeof window !== "undefined") {
  window.Toast = Toast;
}
