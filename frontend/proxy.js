import { NextResponse } from "next/server";

// Legacy LinkedIn Featured URLs should open the public dashboard.
// Authentication remains enforced by protected API endpoints.
export function proxy(request) {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/register" || pathname === "/login" || pathname === "/register/" || pathname === "/login/") {
    return NextResponse.redirect(new URL("/", request.url), 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|api).*)"],
};
