import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { saveAuthCookies } from "@/app/api/_utils/utils";
import { checkSession } from "@/lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );
  const isPrivateRoute = privateRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (!accessToken) {
    if (refreshToken) {
      // If the session cannot be refreshed, the user has to sign in again.
      const data = await checkSession().catch(() => null);
      const setCookie = data?.headers["set-cookie"];

      if (setCookie) {
        await saveAuthCookies(setCookie);

        if (isPublicRoute) {
          return NextResponse.redirect(new URL("/", request.url));
        }

        if (isPrivateRoute) {
          // The page needs the new cookies too. Only the request gets them:
          // a response header could be read by scripts.
          const headers = new Headers(request.headers);
          headers.set("Cookie", cookieStore.toString());
          return NextResponse.next({ request: { headers } });
        }
      }
    }

    if (isPublicRoute) {
      return NextResponse.next();
    }

    if (isPrivateRoute) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  } else {
    if (isPublicRoute) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (isPrivateRoute) {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
