import { promises as fs } from "fs";
import path from "path";

export type Lead = {
  email: string;
  name?: string;
  company?: string;
  plan?: string;
  source?: string;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

export async function saveLead(lead: Lead): Promise<void> {
  // 1) Always log — visible in any hosting platform's logs, even read-only ones.
  console.log("[lead]", JSON.stringify(lead));

  // 2) Optional webhook (Zapier / Make / Slack / CRM).
  const hook = process.env.LEADS_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("[lead] webhook failed:", err);
    }
  }

  // 3) Best-effort local persistence (works with `next start` / self-host).
  //    Silently skipped on read-only serverless filesystems.
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: Lead[] = [];
    try {
      existing = JSON.parse(await fs.readFile(LEADS_FILE, "utf8"));
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }
    existing.push(lead);
    await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2));
  } catch {
    // Read-only FS (e.g. serverless) — webhook + logs are the durable path there.
  }
}
