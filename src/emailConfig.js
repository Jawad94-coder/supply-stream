export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function assertEmailConfig() {
  const missing = Object.entries(EMAILJS).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) {
    throw new Error(`EmailJS not configured: missing ${missing.join(', ')}. Set VITE_EMAILJS_* in .env / Vercel.`);
  }
}
