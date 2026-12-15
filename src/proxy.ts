import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, Vercel endpoints, files with an extension,
  // and the generated metadata routes that have no extension in their URL:
  // /icon lives at the app root, and /{locale}/opengraph-image must reach its
  // route as is (as-needed would otherwise redirect /es/... to an unprefixed 404).
  matcher: "/((?!api|_next|_vercel|icon|.*opengraph-image|.*\\..*).*)",
};
