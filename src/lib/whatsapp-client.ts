const GRAPH_API_VERSION = "v21.0";

// Studio's own WhatsApp number — where form submissions get relayed.
// Override with WHATSAPP_NOTIFY_TO if the recipient number ever changes.
const NOTIFY_TO = process.env.WHATSAPP_NOTIFY_TO ?? "905303445282";

/**
 * Best-effort notification to the studio's WhatsApp. Never throws — a failed
 * notification shouldn't fail the visitor's form submission, since the
 * submission is already durably stored separately.
 */
export async function notifyOwnerOnWhatsApp(text: string) {
  try {
    await sendWhatsAppMessage(NOTIFY_TO, text);
  } catch (error) {
    console.error("whatsapp owner notification failed", error);
  }
}

export async function sendWhatsAppMessage(to: string, text: string) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error("whatsapp_not_configured");
  }

  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_API_VERSION}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: text },
      }),
    },
  );

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`whatsapp_send_failed: ${res.status} ${body}`);
  }
}
