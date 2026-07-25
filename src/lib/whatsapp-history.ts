import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ChatMessage } from "@/lib/assistant";
import { MAX_HISTORY_MESSAGES } from "@/lib/assistant";

const DATA_DIR = path.join(process.cwd(), "data", "whatsapp");

/**
 * One JSON file per phone number. Same "not persistent on serverless hosts"
 * caveat as the other local data stores in this project — fine for
 * dev/small-scale use, swap for a real datastore before relying on it.
 */
function fileFor(phone: string) {
  const safe = phone.replace(/[^0-9]/g, "");
  return path.join(DATA_DIR, `${safe}.json`);
}

export async function getHistory(phone: string): Promise<ChatMessage[]> {
  try {
    const raw = await readFile(fileFor(phone), "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function appendHistory(
  phone: string,
  userMessage: string,
  assistantMessage: string,
) {
  const history = await getHistory(phone);
  history.push({ role: "user", content: userMessage });
  history.push({ role: "assistant", content: assistantMessage });

  const trimmed = history.slice(-MAX_HISTORY_MESSAGES);

  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(fileFor(phone), JSON.stringify(trimmed), "utf8");
}
