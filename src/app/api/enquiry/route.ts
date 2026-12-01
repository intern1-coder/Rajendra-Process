import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry/schema";
import { saveEnquiry } from "@/lib/enquiry/store";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 16 * 1024;

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`enquiry:${ip ?? "unknown"}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the form.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Honeypot filled: pretend success so bots get no signal.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true, id: null }, { status: 201 });
  }

  const enquiry = { ...parsed.data };
  delete (enquiry as { website?: string }).website;
  const record = await saveEnquiry(enquiry, ip);
  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
