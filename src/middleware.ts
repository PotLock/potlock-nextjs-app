import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Close hosted API entry points and every non-read request as well as the UI.
  if (
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    !["GET", "HEAD"].includes(request.method)
  ) {
    return NextResponse.json(
      {
        error:
          "The hosted POTLOCK app is closed. Source code is available at https://github.com/PotLock/potlock-nextjs-app.",
      },
      { status: 410, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (pathname === "/open-source") return NextResponse.next();

  // Drop old campaign, account, referral, and wallet callback query parameters.
  return NextResponse.redirect(new URL("/open-source", request.url), 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|favicon\\.ico|favicon\\.png|logo\\.png).*)"],
};
