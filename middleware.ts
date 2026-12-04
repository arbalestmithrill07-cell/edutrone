import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE, isRole } from "@/lib/auth/demo";

export function middleware(req: NextRequest) {
  const role = req.cookies.get(DEMO_COOKIE)?.value;
  if (!isRole(role)) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
