import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/authCookie";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = Boolean(request.cookies.get(AUTH_COOKIE_NAME)?.value);

  if (pathname === "/") {
    if (isLoggedIn) return NextResponse.redirect(new URL("/products", request.url));
    return NextResponse.next();
  }

  if (!isLoggedIn) return NextResponse.redirect(new URL("/", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/products/:path*", "/product/:path*", "/cart/:path*"],
};
