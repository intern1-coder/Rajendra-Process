import { NextResponse } from "next/server";
import { z } from "zod";
import { answer } from "@/lib/chatbot/retrieval";
import { getKnowledgeIndex } from "@/lib/chatbot/knowledge";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const chatSchema = z.object({
  message: z.string().trim().min(1, "Type a question first").max(300),
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`chat:${ip ?? "unknown"}`, 60, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Slow down a little." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid message." },
      { status: 422 },
    );
  }

  const result = answer(getKnowledgeIndex(), parsed.data.message);
  return NextResponse.json({ ok: true, result });
}
