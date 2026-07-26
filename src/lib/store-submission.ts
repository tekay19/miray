import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

/**
 * Local append-only log, best-effort only. On a serverless host (e.g.
 * Vercel) the filesystem is read-only/ephemeral, so writes here can fail or
 * silently not persist — the real delivery channel is the visitor-sent
 * WhatsApp message (see whatsapp-link.ts), this is just a local backup when
 * running somewhere with a writable disk. Never let a failure here break
 * the visitor's form submission.
 */
export async function storeSubmission(
  file: string,
  entry: Record<string, unknown>,
) {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(
      path.join(DATA_DIR, file),
      JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }) + "\n",
      "utf8",
    );
  } catch (error) {
    console.error(`storeSubmission failed for ${file}`, error);
  }
}
