import { NextResponse } from "next/server";
import { forwardLead, parseLead, rateLimit, saveLead } from "@/lib/leads";

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 20_000) {
    return NextResponse.json(
      { ok: false, message: "The enquiry is too large to accept." },
      { status: 413 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many enquiries from this connection. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  const parsed = parseLead(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, message: parsed.message }, { status: 400 });
  }

  if (parsed.spam) {
    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your enquiry has been received. We aim to reply within two working days with next steps for a site assessment.",
    });
  }

  try {
    const id = await saveLead(parsed.data);
    await forwardLead(parsed.data, id);
    return NextResponse.json({
      ok: true,
      id,
      message:
        "Thank you. Your enquiry has been received. We aim to reply within two working days with next steps for a site assessment and written quote.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be stored. Please try again shortly." },
      { status: 500 },
    );
  }
}
