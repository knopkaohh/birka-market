import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Старая страница подбора закрыта: постоянный переход на /birki/. */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/kak-vybrat" || path === "/kak-vybrat/") {
    const url = request.nextUrl.clone();
    url.pathname = "/birki/";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/kak-vybrat", "/kak-vybrat/"],
};
