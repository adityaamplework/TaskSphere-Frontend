/**
 * TaskSphere - Form Validation
 */

const FormValidator = {
  /**
   * Validate required field
   */
  validateRequired(input, message = "This field is required") {
    const value = input.value.trim();
    if (!value) {
      this.showError(input, message);
      return false;
    }
    this.clearError(input);
    return true;
  },

  /**
   * Validate email format
   */
  validateEmail(input) {
    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      this.showError(input, "Email is required");
      return false;
    }

    if (!emailRegex.test(value)) {
      this.showError(input, "Please enter a valid email address");
      return false;
    }

    this.clearError(input);
    return true;
  },

  /**
   * Validate password strength
   */
  validatePassword(input) {
    const value = input.value;
    const minLength = Config.PASSWORD.MIN_LENGTH;

    if (!value) {
      this.showError(input, "Password is required");
      return false;
    }

    if (value.length < minLength) {
      this.showError(
        input,
        `Password must be at least ${minLength} characters`
      );
      return false;
    }

    if (Config.PASSWORD.REQUIRE_UPPERCASE && !/[A-Z]/.test(value)) {
      this.showError(
        input,
        "Password must contain at least one uppercase letter"
      );
      return false;
    }

    if (Config.PASSWORD.REQUIRE_LOWERCASE && !/[a-z]/.test(value)) {
      this.showError(
        input,
        "Password must contain at least one lowercase letter"
      );
      return false;
    }

    if (Config.PASSWORD.REQUIRE_NUMBER && !/[0-9]/.test(value)) {
      this.showError(input, "Password must contain at least one number");
      return false;
    }

    this.clearError(input);
    return true;
  },

  /**
   * Validate password match
   */
  validateMatch(input, matchInput, message = "Values do not match") {
    if (input.value !== matchInput.value) {
      this.showError(input, message);
      return false;
    }
    this.clearError(input);
    return true;
  },

  /**
   * Validate min length
   */
  validateMinLength(input, minLength, message) {
    const value = input.value.trim();
    if (value.length < minLength) {
      this.showError(
        input,
        message || `Minimum ${minLength} characters required`
      );
      return false;
    }
    this.clearError(input);
    return true;
  },

  /**
   * Show error message
   */
  showError(input, message) {
    input.classList.add("error");
    const errorEl = document.getElementById(input.id + "Error");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  },

  /**
   * Clear error message
   */
  clearError(input) {
    input.classList.remove("error");
    const errorEl = document.getElementById(input.id + "Error");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  },

  /**
   * Clear all errors in form
   */
  clearErrors(form) {
    form.querySelectorAll(".form-input, .form-select").forEach((input) => {
      this.clearError(input);
    });
    form.querySelectorAll(".form-error").forEach((el) => {
      el.classList.add("hidden");
    });
  },
};

FormValidator.getPasswordStrength = function (value) {
  let score = 0;
  if (!value) return { score: 0, label: "Empty" };
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  const labels = ["Weak", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] };
};

FormValidator.bindAutoClear = function (formElement) {
  if (!formElement) return;
  formElement.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => this.clearError(field));
  });
};

// Make available globally
window.FormValidator = FormValidator;
