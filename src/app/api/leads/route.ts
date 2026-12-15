import { NextResponse } from "next/server";
import { LeadApiResponse, validateLeadPayload } from "@/lib/lead-schema";
import { readEnv } from "@/lib/env";
const WEBHOOK_TIMEOUT_MS = 8000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<LeadApiResponse>(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const validation = validateLeadPayload(body, {
    checkTiming: true,
    nowMs: Date.now(),
  });

  if (!validation.ok) {
    return NextResponse.json<LeadApiResponse>(
      {
        ok: false,
        error: validation.error,
        ...(validation.fieldErrors ? { fieldErrors: validation.fieldErrors } : {}),
      },
      { status: 400 }
    );
  }

  const webhookUrl = readEnv("LEAD_WEBHOOK_URL");
  if (!webhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[POST /api/leads] LEAD_WEBHOOK_URL not set (dev mode):", validation.data);
      return NextResponse.json<LeadApiResponse>({
        ok: true,
        lead: validation.data,
      });
    }

    console.error("[POST /api/leads] LEAD_WEBHOOK_URL is missing in production.");
    return NextResponse.json<LeadApiResponse>(
      {
        ok: false,
        error: "Lead delivery is temporarily unavailable. Please call or WhatsApp us directly.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...validation.data,
        page: validation.data.page,
        secret: readEnv("LEAD_WEBHOOK_SECRET"),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    let webhookJson: unknown = null;
    try {
      webhookJson = await response.json();
    } catch {
      webhookJson = null;
    }

    const delivered =
      response.ok &&
      typeof webhookJson === "object" &&
      webhookJson !== null &&
      (webhookJson as { ok?: unknown }).ok === true;

    if (!delivered) {
      console.error(
        `[POST /api/leads] Webhook delivery failed (status ${response.status}):`,
        webhookJson
      );
      return NextResponse.json<LeadApiResponse>(
        {
          ok: false,
          error: "Could not deliver your enquiry right now. Please call or WhatsApp us.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json<LeadApiResponse>({
      ok: true,
      lead: validation.data,
    });
  } catch (error) {
    console.error("[POST /api/leads] Webhook delivery failed:", error);
    return NextResponse.json<LeadApiResponse>(
      {
        ok: false,
        error: "Network timeout while sending your details. Please call or WhatsApp us.",
      },
      { status: 504 }
    );
  }
}
