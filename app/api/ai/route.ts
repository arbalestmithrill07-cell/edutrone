import { NextResponse, type NextRequest } from "next/server";
import { aiRequestSchema, getProvider, systemPrompts } from "@/lib/ai";
import { DEMO_COOKIE, isRole } from "@/lib/auth/demo";

// Simple in-memory rate limit (per instance). Phase 3 moves this to Upstash/Redis.
const hits = new Map<string, { count: number; reset: number }>();
const LIMIT = 30;
const WINDOW_MS = 60_000;

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > LIMIT;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const parsed = aiRequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  // Only the public enrollment chatbot may be used without signing in.
  const role = req.cookies.get(DEMO_COOKIE)?.value;
  if (!isRole(role) && parsed.data.feature !== "enrollment-chatbot") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const provider = getProvider();
  const system = systemPrompts[parsed.data.feature];
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of provider.stream(parsed.data, system)) controller.enqueue(encoder.encode(chunk));
      } catch {
        controller.enqueue(encoder.encode("\n\n_Sorry — the assistant hit an error. Please try again._"));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: { "content-type": "text/plain; charset=utf-8", "x-ai-provider": provider.name, "cache-control": "no-store" },
  });
}
