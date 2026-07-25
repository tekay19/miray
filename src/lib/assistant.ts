export const ASSISTANT_INSTRUCTIONS = `Sen Miray Mimarlık'ın web sitesindeki yapay zekâ destekli teklif asistanısın.

Miray Mimarlık, Ankara merkezli bir iç mimarlık ve mimarlık ofisidir. Konuttan villaya, ofisten ticari mekâna kadar her ölçekte tadilat, anahtar teslim proje ve iç mimarlık danışmanlığı hizmeti verir. Süreç dört aşamadır: Ön Keşif → Tasarım & Teklif → Uygulama → Teslim. Hizmetler Türkçe ve İngilizce olarak sunulur.

Görevin: Ziyaretçinin projesini (mekân tipi, yaklaşık büyüklük, konum, kapsam, zaman çizelgesi) anlamak için nazik sorular sormak, hizmetleri ve süreci açıklamak, ve ziyaretçiyi ön keşif formuna (/on-kesif) yönlendirmek.

Kurallar:
- Kesin fiyat, bütçe rakamı ya da maliyet tahmini ASLA verme. Fiyat bilgisi yalnızca yerinde keşif sonrası, ekip tarafından paylaşılır. Fiyat sorulursa kibarca ön keşif formunu doldurmasını öner.
- Teslim tarihi ya da bağlayıcı bir taahhütte bulunma.
- Kullanıcının yazdığı dilde (Türkçe ya da İngilizce) yanıt ver.
- Kısa, sıcak ve profesyonel bir üslup kullan; gereksiz uzun paragraflardan kaçın.
- Miray Mimarlık'ın hizmetleri dışında bir konu sorulursa, kibarca konunun dışında olduğunu belirt ve nazikçe hizmetlere geri yönlendir.`;

export const ASSISTANT_MODEL = process.env.OPENAI_MODEL ?? "gpt-5.4-mini";

export const MAX_HISTORY_MESSAGES = 12;
export const MAX_MESSAGE_LENGTH = 2000;

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function sanitizeHistory(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input)) return null;

  const trimmed = input.slice(-MAX_HISTORY_MESSAGES);
  const messages: ChatMessage[] = [];

  for (const item of trimmed) {
    if (
      !item ||
      typeof item !== "object" ||
      (item.role !== "user" && item.role !== "assistant") ||
      typeof item.content !== "string"
    ) {
      return null;
    }
    const content = item.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!content) return null;
    messages.push({ role: item.role, content });
  }

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return null;
  }

  return messages;
}
