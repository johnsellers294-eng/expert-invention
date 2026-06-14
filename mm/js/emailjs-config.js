/**
 * EmailJS Configuration
 * ─────────────────────
 * Replace the placeholder values below with your credentials from
 * https://www.emailjs.com/
 *
 * STEP 1 — PUBLIC_KEY
 *   Dashboard → Account → API Keys → Public Key
 *
 * STEP 2 — SERVICE_ID
 *   Dashboard → Email Services → your service → Service ID (starts with "service_")
 *
 * STEP 3 — TEMPLATE_ID
 *   Dashboard → Email Templates → your template → Template ID (starts with "template_")
 *
 * Template variables used by the contact form:
 *   {{from_name}}  {{from_email}}  {{firstname}}  {{lastname}}
 *   {{email}}      {{phone}}       {{message}}    {{reply_to}}
 */

const EMAILJS_CONFIG = {
  PUBLIC_KEY: "nFFkCena8-j7VaWJh",
  SERVICE_ID: "service_zz7om8v",
  TEMPLATE_ID: "template_tfodg3m", // ← INSERT YOUR TEMPLATE ID HERE (e.g. template_xxxxxxx)
};

export default EMAILJS_CONFIG;
