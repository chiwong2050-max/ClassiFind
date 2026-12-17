// classifind-canonical-20261217: pass the request path to the root layout so each page can
// emit its own canonical, title and description. Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-cf-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/).*)"],
};
