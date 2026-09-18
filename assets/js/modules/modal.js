/**
 * TaskSphere - Accessible Modal Manager
 */

const Modal = {
  activeModal: null,

  init() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.activeModal) {
        this.close(this.activeModal);
      }
    });
  },

  open(modalId) {
    const el = typeof modalId === "string" ? document.getElementById(modalId) : modalId;
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    this.activeModal = el;

    if (!el.dataset.backdropBound) {
      el.addEventListener("click", (e) => {
        if (e.target === el) {
          this.close(el);
        }
      });
      el.dataset.backdropBound = "true";
    }
  },

  close(modalId) {
    const el = typeof modalId === "string" ? document.getElementById(modalId) : modalId;
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (this.activeModal === el) {
      this.activeModal = null;
    }
  },
};

if (typeof window !== "undefined") {
  window.Modal = Modal;
}
