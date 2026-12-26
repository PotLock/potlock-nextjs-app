import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Enforce closure here too, independently of routing middleware.
export function GET() {
  return NextResponse.json(
    { error: "Hosted uploads are no longer available." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
