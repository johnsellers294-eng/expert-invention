/**
 * Contact Form — EmailJS Integration
 * Credentials are loaded from emailjs-config.js (edit that file only).
 */
import EMAILJS_CONFIG from "./emailjs-config.js";

(function () {
  "use strict";

  const LOG_PREFIX = "[Contact Form]";

  const PLACEHOLDER_PATTERN = /^(YOUR_|your_)/i;

  /** Returns true when a config value is missing or still a placeholder. */
  function isMissingConfigValue(value) {
    return (
      value == null ||
      String(value).trim() === "" ||
      PLACEHOLDER_PATTERN.test(String(value).trim())
    );
  }

  /** Validates EmailJS credentials before initialization or send. */
  function validateEmailJsConfig(config) {
    const errors = [];

    if (!config || typeof config !== "object") {
      errors.push("Configuration object failed to load from emailjs-config.js.");
      return errors;
    }

    if (isMissingConfigValue(config.PUBLIC_KEY)) {
      errors.push("PUBLIC_KEY is missing or still set to the placeholder value.");
    }

    if (isMissingConfigValue(config.SERVICE_ID)) {
      errors.push("SERVICE_ID is missing or still set to the placeholder value.");
    } else if (!String(config.SERVICE_ID).startsWith("service_")) {
      errors.push(
        'SERVICE_ID must start with "service_". Check EmailJS → Email Services.'
      );
    }

    if (isMissingConfigValue(config.TEMPLATE_ID)) {
      errors.push("TEMPLATE_ID is missing or still set to the placeholder value.");
    } else if (!String(config.TEMPLATE_ID).startsWith("template_")) {
      errors.push(
        'TEMPLATE_ID must start with "template_". A service ID was likely pasted into the wrong field.'
      );
    }

    return errors;
  }

  /** Extracts a readable message from EmailJS / network errors. */
  function formatEmailJsError(error) {
    if (!error) return "Unknown error — no details returned.";

    const parts = [];

    if (error.status) parts.push("Status " + error.status);
    if (error.text) parts.push(String(error.text));

    if (error.message && !parts.length) parts.push(error.message);

    if (typeof error === "string") parts.push(error);

    return parts.length ? parts.join(" — ") : JSON.stringify(error);
  }

  function logConfigState(errors) {
    if (errors && errors.length) {
      console.group(LOG_PREFIX + " EmailJS configuration");
      console.warn("PUBLIC_KEY:", maskKey(EMAILJS_CONFIG.PUBLIC_KEY));
      console.warn("SERVICE_ID:", EMAILJS_CONFIG.SERVICE_ID || "(empty)");
      console.warn("TEMPLATE_ID:", EMAILJS_CONFIG.TEMPLATE_ID || "(empty)");
      console.groupEnd();
    }
  }

  function maskKey(key) {
    if (!key || isMissingConfigValue(key)) return "(not configured)";
    const str = String(key);
    if (str.length <= 8) return "***";
    return str.slice(0, 4) + "…" + str.slice(-4);
  }

  /* ── SDK availability ── */
  if (typeof emailjs === "undefined") {
    console.error(
      LOG_PREFIX,
      "EmailJS SDK not loaded. Ensure the EmailJS script tag appears before contact.js in index.html."
    );
    return;
  }

  const configErrors = validateEmailJsConfig(EMAILJS_CONFIG);
  logConfigState(configErrors);
  if (configErrors.length) {
    console.error(LOG_PREFIX + " Configuration errors:");
    configErrors.forEach(function (msg) {
      console.error("  • " + msg);
    });
  }

  /* EmailJS v4 requires init({ publicKey }) — not init(string) */
  try {
    emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
    console.info(LOG_PREFIX, "EmailJS initialized successfully.");
  } catch (initError) {
    console.error(LOG_PREFIX, "EmailJS initialization failed:", initError);
    return;
  }

  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("cf-submit");
  const alertBox = document.getElementById("contact-alert");

  if (!form || !submitBtn || !alertBox) {
    console.error(LOG_PREFIX, "Required DOM elements not found.");
    return;
  }

  const alertMsg = alertBox.querySelector(".contact-alert__msg");
  const alertIcon = alertBox.querySelector(".contact-alert__icon");
  const alertClose = alertBox.querySelector(".contact-alert__close");

  function showAlert(type, message) {
    alertBox.hidden = false;
    alertBox.classList.remove("alert--error", "alert--success");
    alertBox.classList.add(type === "error" ? "alert--error" : "alert--success");
    alertIcon.textContent = type === "error" ? "✕" : "✓";
    alertMsg.textContent = message;

    if (type === "success") {
      setTimeout(hideAlert, 6000);
    }

    alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideAlert() {
    alertBox.hidden = true;
    alertBox.classList.remove("alert--error", "alert--success");
  }

  alertClose.addEventListener("click", hideAlert);

  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById("err-" + fieldId.replace("cf-", ""));
    if (!field || !errorSpan) return;

    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    errorSpan.textContent = message;
  }

  function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById("err-" + fieldId.replace("cf-", ""));
    if (!field || !errorSpan) return;

    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    errorSpan.textContent = "";
  }

  function resetAllFields() {
    ["cf-firstname", "cf-lastname", "cf-email", "cf-phone", "cf-message"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove("is-invalid", "is-valid");
        const errEl = document.getElementById("err-" + id.replace("cf-", ""));
        if (errEl) errEl.textContent = "";
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function isValidPhone(phone) {
    if (phone.trim() === "") return true;
    return /^[\+\d\s\-\(\)]{7,20}$/.test(phone.trim());
  }

  function validateForm() {
    let isValid = true;

    const firstName = document.getElementById("cf-firstname").value.trim();
    const lastName = document.getElementById("cf-lastname").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const phone = document.getElementById("cf-phone").value.trim();
    const message = document.getElementById("cf-message").value.trim();

    if (firstName === "") {
      setFieldError("cf-firstname", "First name is required.");
      isValid = false;
    } else if (firstName.length < 2) {
      setFieldError("cf-firstname", "First name must be at least 2 characters.");
      isValid = false;
    } else {
      clearFieldError("cf-firstname");
    }

    if (lastName === "") {
      setFieldError("cf-lastname", "Last name is required.");
      isValid = false;
    } else if (lastName.length < 2) {
      setFieldError("cf-lastname", "Last name must be at least 2 characters.");
      isValid = false;
    } else {
      clearFieldError("cf-lastname");
    }

    if (email === "") {
      setFieldError("cf-email", "Email address is required.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setFieldError("cf-email", "Please enter a valid email address (e.g. name@domain.com).");
      isValid = false;
    } else {
      clearFieldError("cf-email");
    }

    if (!isValidPhone(phone)) {
      setFieldError("cf-phone", "Please enter a valid phone number or leave it blank.");
      isValid = false;
    } else {
      clearFieldError("cf-phone");
    }

    if (message === "") {
      setFieldError("cf-message", "Please enter your message.");
      isValid = false;
    } else if (message.length < 10) {
      setFieldError("cf-message", "Your message must be at least 10 characters.");
      isValid = false;
    } else {
      clearFieldError("cf-message");
    }

    if (!isValid) {
      console.warn(LOG_PREFIX, "Validation failed — form not submitted.");
    }

    return isValid;
  }

  ["cf-firstname", "cf-lastname", "cf-email", "cf-message"].forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("blur", function () {
      if (el.value.trim() !== "") validateForm();
    });
  });

  document.getElementById("cf-email").addEventListener("input", function () {
    if (this.classList.contains("is-invalid") && isValidEmail(this.value)) {
      clearFieldError("cf-email");
    }
  });

  function setLoading(state) {
    submitBtn.disabled = state;
    submitBtn.classList.toggle("is-loading", state);
    submitBtn.querySelector(".btn-submit__text").textContent =
      state ? "Sending…" : "Send Message";
  }

  function buildTemplateParams() {
    const firstname = document.getElementById("cf-firstname").value.trim();
    const lastname = document.getElementById("cf-lastname").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const phone = document.getElementById("cf-phone").value.trim() || "Not provided";
    const message = document.getElementById("cf-message").value.trim();

    return {
      firstname: firstname,
      lastname: lastname,
      email: email,
      phone: phone,
      message: message,
      /* Common EmailJS template aliases — map both naming conventions */
      from_name: firstname + " " + lastname,
      from_email: email,
      reply_to: email,
      user_email: email,
      user_name: firstname + " " + lastname,
      to_name: "Site Owner",
    };
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    hideAlert();

    if (!validateForm()) {
      showAlert("error", "Please fix the errors above before sending your message.");
      return;
    }

    const configErrorsOnSubmit = validateEmailJsConfig(EMAILJS_CONFIG);
    if (configErrorsOnSubmit.length) {
      console.error(LOG_PREFIX, "Cannot send — configuration incomplete:", configErrorsOnSubmit);
      showAlert(
        "error",
        "Email service is not configured yet. Please set your Template ID in js/emailjs-config.js."
      );
      return;
    }

    setLoading(true);

    const templateParams = buildTemplateParams();

    try {
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
      );

      console.info(LOG_PREFIX, "SUCCESS —", response.status, response.text);

      showAlert(
        "success",
        "Your message has been sent! I'll get back to you within 24 hours."
      );
      form.reset();
      resetAllFields();
    } catch (error) {
      const detail = formatEmailJsError(error);

      console.group(LOG_PREFIX + " EmailJS request failed");
      console.error("Detail:", detail);
      console.error("Full error object:", error);
      console.groupEnd();

      showAlert(
        "error",
        "Unable to send your message: " + detail + " Please try again or email us directly."
      );
    } finally {
      setLoading(false);
    }
  });
})();
