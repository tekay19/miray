// Studio's own WhatsApp number, used for visitor-initiated wa.me links —
// no Business API needed: the visitor's own WhatsApp (app or Web) opens
// with the message pre-filled, and they hit send themselves.
const OWNER_WHATSAPP_NUMBER = "905303445282";

/**
 * Opens WhatsApp (native app on mobile, WhatsApp Web on desktop) with a
 * pre-filled message to the studio. Must be called synchronously inside a
 * user gesture (e.g. a submit handler, before any `await`) or the browser's
 * popup blocker may block it.
 */
export function openWhatsAppWithMessage(text: string) {
  const url = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
