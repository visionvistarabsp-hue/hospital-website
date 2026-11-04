import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "dev-secret");
const COOKIE_NAME = "nh_session";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  const isLoginPage =
    request.nextUrl.pathname === "/admin" || request.nextUrl.pathname === "/admin/login";

  if (!token) {
    if (isLoginPage) return NextResponse.next();
    const url = new URL("/admin", request.url);
    return NextResponse.redirect(url);
  }

  try {
    await jwtVerify(token, secret);
    if (isLoginPage) {
      const url = new URL("/admin/dashboard", request.url);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  } catch {
    const url = new URL("/admin", request.url);
    url.searchParams.set("expired", "1");
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
