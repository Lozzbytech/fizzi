import { NextResponse } from "next/server";

/**
 * Lightweight liveness probe. Returns 200 OK without touching the database
 * or any downstream service, so it stays fast and cheap to poll.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    { status: "ok", timestamp: Date.now() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
