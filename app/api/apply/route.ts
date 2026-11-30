import { NextResponse } from "next/server";
import { Answers, invalidFields, toRow, isMinor, parentRow } from "../../lib/application-form";

// Forwards a lead application to the private Google Sheet (Apps Script web app).
// Needs LEADS_WEBHOOK_URL and LEADS_WEBHOOK_SECRET on the worker. Answers "ok"
// only after the sheet confirmed the row, so a lead is never lost silently.
export const dynamic = "force-dynamic";

const fail = (status: number, error: string, fields?: string[]) =>
  NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 20000) return fail(413, "too_large");

  let body: any;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "bad_json");
  }
  if (!body || typeof body !== "object") return fail(400, "bad_json");
  // Honeypot: bots fill it, people never see it.
  if (body.company) return NextResponse.json({ ok: true });

  const answers: Answers = body.answers && typeof body.answers === "object" ? body.answers : {};
  const bad = invalidFields(answers);
  if (bad.length) return fail(422, "invalid", bad);
  if (body.consent !== true) return fail(422, "consent", ["consent"]);

  const minor = isMinor(answers);
  if (minor && body.parentOk !== true) return fail(422, "parent", ["parentOk"]);

  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_WEBHOOK_SECRET;
  if (!url || !secret) return fail(503, "not_configured");

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        secret,
        row: {
          ...toRow(answers),
          "אישור דיוור": body.marketing === true && !minor ? "כן" : "לא",
          "שפה": body.lang === "en" ? "en" : "he",
          "מקור": typeof body.src === "string" ? body.src.slice(0, 60) : "",
          ...parentRow(answers),
        },
      }),
    });
    const out = (await res.json()) as { ok?: boolean };
    if (!res.ok || !out.ok) return fail(502, "storage");
  } catch {
    return fail(502, "storage");
  }
  return NextResponse.json({ ok: true });
}
