import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

/**
 * Local append-only log. On a serverless host (e.g. Vercel) the filesystem
 * is not persistent between invocations — swap this for real storage or an
 * email/CRM integration before going to production.
 */
export async function storeSubmission(
  file: string,
  entry: Record<string, unknown>,
) {
  await mkdir(DATA_DIR, { recursive: true });
  await appendFile(
    path.join(DATA_DIR, file),
    JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }) + "\n",
    "utf8",
  );
}
