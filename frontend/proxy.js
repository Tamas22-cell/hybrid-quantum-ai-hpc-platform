import { NextResponse } from "next/server";

// The dashboard is public; authenticated API routes retain their own authorization.
// Keep legacy login/register URLs available for owners, but never force visitors there.
export function proxy(request) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
