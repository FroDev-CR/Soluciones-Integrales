/**
 * Eventos para Meta Pixel (anuncios de Facebook/Instagram).
 * Si el pixel no está configurado en app/data/contact.ts, no hace nada.
 *
 * - "Contact": clic en WhatsApp, teléfono o correo.
 * - "Lead": envío del formulario de cotización.
 */
type MetaEvent = "Contact" | "Lead";

declare global {
  interface Window {
    fbq?: (command: "track", event: MetaEvent, params?: Record<string, string>) => void;
  }
}

export function trackEvent(event: MetaEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("track", event, params);
}
