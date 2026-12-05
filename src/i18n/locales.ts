export type Locale = "en" | "id";

export type RouteKey = "home" | "privacy" | "security";

const KNOWN_ROUTES: ReadonlySet<string> = new Set(["/", "/privacy", "/security"]);

/**
 * Normalize a pathname by removing any trailing slash (except root "/").
 */
export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return trimmed === "" ? "/" : trimmed;
}

/**
 * Resolve the route key path (English base path) from any EN or ID pathname.
 */
export function stripLocalePrefix(pathname: string): string {
  const norm = normalizePath(pathname);
  if (norm === "/id") return "/";
  if (norm.startsWith("/id/")) return norm.slice(3) || "/";
  return norm;
}

/**
 * Translate the current pathname cleanly to the target locale (1-to-1 route parity).
 * Unknown paths (such as 404) safely fall back to the target locale home route.
 */
export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  if (!KNOWN_ROUTES.has(basePath)) {
    return targetLocale === "id" ? "/id" : "/";
  }
  if (targetLocale === "en") {
    return basePath;
  }
  return basePath === "/" ? "/id" : `/id${basePath}`;
}

/**
 * Return the localized path for a known semantic route key.
 */
export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  const base = route === "home" ? "/" : `/${route}`;
  return getAlternatePath(base, locale);
}

/**
 * Build an absolute canonical URL on meguustudio.tech without trailing slash drift.
 */
export function getCanonicalUrl(pathname: string, siteOrigin = "https://meguustudio.tech"): string {
  const norm = normalizePath(pathname);
  const origin = siteOrigin.endsWith("/") ? siteOrigin.slice(0, -1) : siteOrigin;
  return norm === "/" ? `${origin}/` : `${origin}${norm}`;
}
