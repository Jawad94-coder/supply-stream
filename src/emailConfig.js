// EmailJS IDs and public key are designed to be public (they ship in the browser bundle).
// Env vars override these defaults if set.
export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_ipn7e1m',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ebqgh1r',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'wOTMRRKl7JvR9jbH0',
};

export function assertEmailConfig() {
  const missing = Object.entries(EMAILJS).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) {
    throw new Error(`EmailJS not configured: missing ${missing.join(', ')}.`);
  }
}
