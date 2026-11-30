import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { i18n } from "./i18n-config";

import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

function getLocale(request: NextRequest): string | undefined {
  // Negotiator expects plain object so we need to transform headers
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  // @ts-ignore locales are readonly
  const locales: string[] = i18n.locales;

  // Use negotiator and intl-localematcher to get best locale
  let languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales,
  );

  const locale = matchLocale(languages, locales, i18n.defaultLocale);

  return locale;
}

// Static assets in /public (file extensions) should bypass i18n routing.
const STATIC_FILE_RE =
  /\.(png|jpg|jpeg|svg|gif|webp|ico|css|js|txt|xml|pdf|mp4|webm|woff2?|ttf|otf)$/i;

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip middleware entirely for static asset files in /public
  if (STATIC_FILE_RE.test(pathname)) {
    return;
  }

  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  // Next.js metadata routes (favicon, social images, etc.) live at the app
  // root with no locale prefix — they must bypass the i18n redirect or they
  // 404 (which breaks og:image link previews).
  const isMetadataRoute =
    pathname.includes("icon") ||
    pathname.includes("opengraph-image") ||
    pathname.includes("twitter-image");

  // Redirect if there is no locale

  if (pathnameIsMissingLocale && !isMetadataRoute) {
    const locale = getLocale(request);

    // e.g. incoming request is /products
    // The new URL is now /en-US/products
    // 308 (permanent) so Google consolidates ranking signals onto the
    // locale URL instead of keeping the bare "/" as a duplicate.
    return NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
        request.url,
      ),
      308,
    );
  }
}

export const config = {
  // Skip Next.js internals + API; static-asset bypass handled inside middleware().
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
