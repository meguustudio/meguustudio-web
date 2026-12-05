export type Locale = "en" | "id";

export type RouteKey = "home" | "privacy" | "security";

const KNOWN_ROUTES: ReadonlySet<string> = new Set(["/", "/privacy", "/security"]);

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return trimmed === "" ? "/" : trimmed;
}

export function stripLocalePrefix(pathname: string): string {
  const norm = normalizePath(pathname);
  if (norm === "/id") return "/";
  if (norm.startsWith("/id/")) return norm.slice(3) || "/";
  return norm;
}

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

export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  const base = route === "home" ? "/" : `/${route}`;
  return getAlternatePath(base, locale);
}

export function getCanonicalUrl(pathname: string, siteOrigin = "https://meguustudio.tech"): string {
  const norm = normalizePath(pathname);
  const origin = siteOrigin.endsWith("/") ? siteOrigin.slice(0, -1) : siteOrigin;
  return norm === "/" ? `${origin}/` : `${origin}${norm}`;
}
