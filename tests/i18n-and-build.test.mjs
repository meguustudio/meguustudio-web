import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";
import {
  getAlternatePath,
  getCanonicalUrl,
  getLocalizedPath,
  normalizePath,
} from "../src/i18n/locales.ts";

const DIST_DIR = resolve("dist");

function walkFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walkFiles(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

test("locale routing translates EN and ID routes 1-to-1", () => {
  assert.equal(normalizePath("/privacy/"), "/privacy");
  assert.equal(normalizePath("/"), "/");

  assert.equal(getAlternatePath("/", "id"), "/id");
  assert.equal(getAlternatePath("/id", "en"), "/");
  assert.equal(getAlternatePath("/id/", "en"), "/");
  assert.equal(getAlternatePath("/privacy", "id"), "/id/privacy");
  assert.equal(getAlternatePath("/privacy/", "id"), "/id/privacy");
  assert.equal(getAlternatePath("/id/privacy", "en"), "/privacy");
  assert.equal(getAlternatePath("/security", "id"), "/id/security");
  assert.equal(getAlternatePath("/id/security", "en"), "/security");

  assert.equal(getAlternatePath("/404", "en"), "/");
  assert.equal(getAlternatePath("/404", "id"), "/id");

  assert.equal(getLocalizedPath("home", "en"), "/");
  assert.equal(getLocalizedPath("home", "id"), "/id");
  assert.equal(getLocalizedPath("privacy", "id"), "/id/privacy");
  assert.equal(getLocalizedPath("security", "en"), "/security");

  assert.equal(getCanonicalUrl("/"), "https://meguustudio.tech/");
  assert.equal(getCanonicalUrl("/privacy/"), "https://meguustudio.tech/privacy");
  assert.equal(getCanonicalUrl("/id/security"), "https://meguustudio.tech/id/security");
});

test("dist contains all expected static routes, metadata, and assets", () => {
  assert.ok(existsSync(DIST_DIR), "dist/ directory must exist after astro build");

  const expectedFiles = [
    "index.html",
    "privacy.html",
    "security.html",
    "404.html",
    "id.html",
    join("id", "privacy.html"),
    join("id", "security.html"),
    "_headers",
    "robots.txt",
    "sitemap-index.xml",
    "favicon.svg",
    "og-card.png",
    "theme-init.js",
    "theme-toggle.js",
    join(".well-known", "security.txt"),
  ];

  for (const rel of expectedFiles) {
    assert.ok(existsSync(join(DIST_DIR, rel)), `Expected built file missing: dist/${rel}`);
  }
});

test("built HTML enforces strict CSP (zero inline script or style blocks)", () => {
  const htmlFiles = walkFiles(DIST_DIR).filter((f) => f.endsWith(".html"));
  assert.ok(htmlFiles.length >= 7, `Expected at least 7 HTML files, got ${htmlFiles.length}`);

  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    for (const [, attrs, body] of scriptTags) {
      assert.match(attrs, /\bsrc="\//i, `Non-external script found in ${file}`);
      assert.equal(body.trim(), "", `Inline script body found in ${file}`);
    }

    assert.equal(
      /<style\b/i.test(html),
      false,
      `Inline <style> block found in ${file} (would violate style-src 'self')`,
    );

    assert.equal(
      /\sstyle="/i.test(html),
      false,
      `Inline style attribute found in ${file} (would violate style-src 'self')`,
    );
  }

  const cssFiles = walkFiles(DIST_DIR).filter((f) => f.endsWith(".css"));
  assert.ok(cssFiles.length >= 1, "Expected at least 1 built CSS file");
  for (const cssFile of cssFiles) {
    const css = readFileSync(cssFile, "utf8");
    assert.equal(
      /data:font\//i.test(css),
      false,
      `Inlined data:font URI found in ${cssFile} (would violate font-src 'self')`,
    );
  }
});

test("built output has zero third-party telemetry/CDN requests and zero PII leaks", () => {
  const textExts = new Set([".html", ".css", ".js", ".xml", ".txt", ".svg"]);
  const builtFiles = walkFiles(DIST_DIR).filter((f) => {
    const idx = f.lastIndexOf(".");
    return idx >= 0 && textExts.has(f.slice(idx));
  });

  const forbiddenTerms = [
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "googletagmanager.com",
    "google-analytics.com",
    "cdn.jsdelivr.net",
    "figma.com",
    "@gmail.com",
    "file:///",
    "c:\\users",
  ];

  const extraDenylist = (process.env.OPSEC_FORBIDDEN_TERMS ?? "")
    .split(",")
    .map((term) => term.trim().toLowerCase())
    .filter(Boolean);
  const allForbiddenTerms = [...forbiddenTerms, ...extraDenylist];

  const forbiddenPatterns = [/[a-z]:\\(?:users|workspace)\\/i, /\/users\/[^/\s]+\//i];

  for (const file of builtFiles) {
    const content = readFileSync(file, "utf8");
    const lower = content.toLowerCase();
    for (const term of allForbiddenTerms) {
      assert.equal(
        lower.includes(term),
        false,
        `Forbidden term "${term}" found in built artifact ${file}`,
      );
    }
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(content),
        false,
        `Forbidden path pattern ${pattern} found in built artifact ${file}`,
      );
    }
  }
});

test("derived brand assets match canonical masters and og-card.png is 1280x640", () => {
  const brandFavicon = readFileSync(resolve("brand/assets/favicon.svg"), "utf8");
  const publicFavicon = readFileSync(resolve("public/favicon.svg"), "utf8");
  assert.equal(
    publicFavicon,
    brandFavicon,
    "public/favicon.svg must match brand/assets/favicon.svg",
  );

  const wordmark = readFileSync(resolve("brand/assets/logo-wordmark.svg"), "utf8");
  const wordmarkDark = readFileSync(resolve("brand/assets/logo-wordmark-dark.svg"), "utf8");
  const wordmarkLight = readFileSync(resolve("brand/assets/logo-wordmark-light.svg"), "utf8");
  assert.ok(wordmark.includes('stroke="currentColor"'), "Canonical wordmark must use currentColor");
  assert.ok(wordmarkDark.includes("#F8FAFC"), "Dark wordmark must use Obsidian dark ink");
  assert.ok(wordmarkLight.includes("#090C10"), "Light wordmark must use Alabaster light ink");

  const png = readFileSync(resolve("public/og-card.png"));
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "Invalid PNG signature");
  assert.equal(png.readUInt32BE(16), 1280, "og-card.png width must be 1280");
  assert.equal(png.readUInt32BE(20), 640, "og-card.png height must be 640");
});
