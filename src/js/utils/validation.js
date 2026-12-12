(function (global) {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Declarative validation rules for contact form fields.
   */
  const fieldRules = {
    name(value) {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (trimmed.length > 80) return "Name must be 80 characters or fewer.";
      return "";
    },
    email(value) {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address (e.g. name@domain.com).";
      return "";
    },
    subject(value) {
      const trimmed = value.trim();
      if (!trimmed) return "Please provide a subject.";
      if (trimmed.length < 4) return "Subject must be at least 4 characters.";
      return "";
    },
    message(value) {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter a message.";
      if (trimmed.length < 20) {
        return "Message must be at least 20 characters (" + trimmed.length + "/20).";
      }
      if (trimmed.length > 500) return "Message must not exceed 500 characters.";
      return "";
    }
  };

  /**
   * Validates a single input/textarea and updates its DOM error state.
   */
  function validateField(inputEl, errorEl) {
    const rule = fieldRules[inputEl.name];
    if (!rule) return true;

    const message = rule(inputEl.value);
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      inputEl.classList.remove("is-valid");
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    inputEl.removeAttribute("aria-invalid");
    inputEl.classList.add("is-valid");
    if (errorEl) errorEl.textContent = "";
    return true;
  }

  /**
   * Attaches live blur/input validation and submit handling to the contact form.
   */
  function initContactForm(formEl, options) {
    if (!formEl) return;

    const fields = Array.from(formEl.querySelectorAll("input[name], textarea[name]"));
    const messageEl = formEl.querySelector("#contact-message");
    const counterEl = formEl.querySelector("#message-counter");
    const feedbackEl = formEl.querySelector("#form-feedback");
    const submitBtn = formEl.querySelector("#submit-btn");
    const touched = new Set();

    function updateCounter() {
      if (messageEl && counterEl) {
        counterEl.textContent = messageEl.value.length + " / 500";
      }
    }

    updateCounter();

    fields.forEach(function (field) {
      const errorEl = formEl.querySelector("#error-" + field.name);

      field.addEventListener("blur", function () {
        touched.add(field.name);
        validateField(field, errorEl);
      });

      field.addEventListener("input", function () {
        if (field === messageEl) {
          updateCounter();
        }
        if (touched.has(field.name)) {
          validateField(field, errorEl);
        }
      });
    });

    formEl.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstInvalid = null;
      let allValid = true;

      fields.forEach(function (field) {
        touched.add(field.name);
        const errorEl = formEl.querySelector("#error-" + field.name);
        const valid = validateField(field, errorEl);
        if (!valid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.className = "form-feedback is-error";
          feedbackEl.textContent = "Please fix the highlighted fields before sending.";
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      global.setTimeout(function () {
        const senderName = formEl.querySelector("#contact-name").value.trim();

        formEl.reset();
        touched.clear();
        updateCounter();
        fields.forEach(function (field) {
          field.classList.remove("is-valid");
          field.removeAttribute("aria-invalid");
          const errorEl = formEl.querySelector("#error-" + field.name);
          if (errorEl) errorEl.textContent = "";
        });

        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.className = "form-feedback is-success";
          feedbackEl.textContent =
            "Thank you, " + senderName + "! Your message has been validated and queued.";
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }

        if (options && typeof options.onSuccess === "function") {
          options.onSuccess(senderName);
        }
      }, 350);
    });
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.validation = {
    validateField,
    initContactForm
  };
})(window);
