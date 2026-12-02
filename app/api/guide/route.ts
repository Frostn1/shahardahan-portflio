import { NextResponse } from "next/server";
import type { Answers } from "../../lib/application-form";
import { guideId, guideRow, invalidGuideFields } from "../../lib/guide-form";

// Saves a free-guide request to the same private Leads sheet as /api/apply.
// Answers "ok" only after the sheet confirmed the row.
export const dynamic = "force-dynamic";

const fail = (status: number, error: string, fields?: string[]) =>
  NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 10000) return fail(413, "too_large");

  let body: any;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "bad_json");
  }
  if (!body || typeof body !== "object") return fail(400, "bad_json");
  if (body.company) return NextResponse.json({ ok: true });

  const answers: Answers = body.answers && typeof body.answers === "object" ? body.answers : {};
  const bad = invalidGuideFields(answers);
  if (bad.length) return fail(422, "invalid", bad);
  if (body.consent !== true) return fail(422, "consent", ["consent"]);

  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_WEBHOOK_SECRET;
  if (!url || !secret) return fail(503, "not_configured");

  const guide = guideId(body.guide);
  const src = typeof body.src === "string" ? body.src.slice(0, 40) : "";
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        secret,
        row: {
          ...guideRow(answers, guide),
          "אישור דיוור": body.marketing === true ? "כן" : "לא",
          "שפה": body.lang === "en" ? "en" : "he",
          "מקור": `guide-${guide}${src ? `-${src}` : ""}`,
          "שם ההורה": "",
          "אימייל ההורה": "",
          "אישור הורה": "",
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
