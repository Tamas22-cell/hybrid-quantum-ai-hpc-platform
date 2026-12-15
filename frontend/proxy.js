import { NextResponse } from "next/server";

// Keep login and registration pages reachable. Protected APIs still enforce auth.
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|api).*)"],
};
