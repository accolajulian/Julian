import { NextResponse } from "next/server";
import { inquiryForms, isFieldShown, isInquiryType, validateInquiry, type InquiryType } from "@/lib/inquiry";

/**
 * Inquiry submission endpoint.
 *
 * Delivery is configured with environment variables (see .env.example):
 *   Option A — email via Resend:  RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL
 *   Option B — JSON webhook:       INQUIRY_WEBHOOK_URL
 *
 * If neither is configured the endpoint answers 503 and the form tells the
 * visitor their message was NOT sent — it never pretends to succeed.
 */

export const runtime = "nodejs";

type Delivery = { resend: boolean; webhook: boolean };

function configuredDelivery(): Delivery {
  return {
    resend: Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_TO_EMAIL && process.env.INQUIRY_FROM_EMAIL),
    webhook: Boolean(process.env.INQUIRY_WEBHOOK_URL),
  };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function sendWithResend(type: InquiryType, values: Record<string, string>): Promise<void> {
  const form = inquiryForms[type];
  const shown = form.fields.filter((f) => isFieldShown(f, values));
  const rows = shown
    .map((f) => {
      const v = values[f.name] || "(blank)";
      return `<tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#666;white-space:nowrap">${escapeHtml(
        f.label,
      )}</td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`;
    })
    .join("");
  const text = shown.map((f) => `${f.label}: ${values[f.name] || "(blank)"}`).join("\n\n");
  const who = type === "business" ? values.businessName : values.artistName;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL,
      to: process.env.INQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()),
      reply_to: values.email,
      subject: `New ${form.title}: ${who || values.name}`,
      html: `<h2 style="font-family:sans-serif">${escapeHtml(form.title)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
      text,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text().catch(() => "")}`);
  }
}

async function sendToWebhook(type: InquiryType, values: Record<string, string>): Promise<void> {
  const res = await fetch(process.env.INQUIRY_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      type,
      form: inquiryForms[type].title,
      submittedAt: new Date().toISOString(),
      ...values,
    }),
  });
  if (!res.ok) {
    throw new Error(`Webhook responded ${res.status}`);
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const type = body.type;
  if (!isInquiryType(type)) {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const data = (body.data ?? {}) as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field.
  if (typeof data.company_url === "string" && data.company_url.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const { values, errors } = validateInquiry(type, data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const delivery = configuredDelivery();
  if (!delivery.resend && !delivery.webhook) {
    console.warn("[inquiry] No delivery configured. Set RESEND_* or INQUIRY_WEBHOOK_URL. Submission was not sent.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const tasks: Promise<void>[] = [];
  if (delivery.resend) tasks.push(sendWithResend(type, values));
  if (delivery.webhook) tasks.push(sendToWebhook(type, values));

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled");
  for (const r of results) {
    if (r.status === "rejected") console.error("[inquiry] Delivery failed:", r.reason);
  }

  if (!delivered) {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
