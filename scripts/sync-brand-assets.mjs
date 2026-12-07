import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(".");
const BRAND_DIR = join(ROOT, "brand");
const ASSETS_DIR = join(BRAND_DIR, "assets");
const PUBLIC_DIR = join(ROOT, "public");
const TOKENS_PATH = join(BRAND_DIR, "tokens.json");

const tokens = JSON.parse(readFileSync(TOKENS_PATH, "utf8"));
const DARK = tokens.color.root.dark;
const LIGHT = tokens.color.root.light;

const OG_WIDTH = 1280;
const OG_HEIGHT = 640;

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
].filter(Boolean);

function trimBlankEdgeLines(text) {
  const lines = text.split(/\r?\n/);
  let start = 0;
  let end = lines.length - 1;
  while (start <= end && lines[start].trim() === "") start += 1;
  while (end >= start && lines[end].trim() === "") end -= 1;
  return lines.slice(start, end + 1).join("\n");
}

function extractSvgParts(rawSvg, fallbackViewBox) {
  const cleaned = rawSvg
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, "")
    .replace(/<title[\s\S]*?<\/title>/gi, "")
    .replace(/<desc[\s\S]*?<\/desc>/gi, "")
    .trim();

  const openMatch = cleaned.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>$/i);
  if (!openMatch) {
    throw new Error("Input file does not contain a valid root <svg> element.");
  }

  const attrs = openMatch[1];
  const viewBoxMatch = attrs.match(/\bviewBox="([^"]+)"/i);
  const viewBox = viewBoxMatch ? viewBoxMatch[1].trim() : fallbackViewBox;

  let body = openMatch[2]
    .replace(/<defs>\s*<clipPath\b[^>]*>[\s\S]*?<\/clipPath>\s*<\/defs>/gi, "")
    .replace(/\sclip-path="url\(#[^"]+\)"/gi, "");

  body = trimBlankEdgeLines(normalizePaintToCurrentColor(body));
  return { viewBox, body };
}

function normalizePaintToCurrentColor(svgFragment) {
  return svgFragment.replace(/\b(fill|stroke)="([^"]+)"/gi, (match, prop, value) => {
    const trimmed = value.trim().toLowerCase();
    if (trimmed === "none" || trimmed === "transparent" || trimmed.startsWith("url(")) {
      return match;
    }
    return `${prop}="currentColor"`;
  });
}

function applySolidColor(svgFragment, hex) {
  return svgFragment.replace(/\b(fill|stroke)="currentColor"/g, `$1="${hex}"`);
}

function reindent(block, spaces) {
  const pad = " ".repeat(spaces);
  const lines = trimBlankEdgeLines(block).split(/\r?\n/);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);
  const minIndent = Math.min(...nonEmpty.map((l) => l.match(/^\s*/)[0].length));
  return lines
    .map((l) => (l.trim().length > 0 ? `${pad}${l.slice(minIndent)}` : ""))
    .filter((l) => l.length > 0)
    .join("\n");
}

function unwrapOuterGroup(body, groupId) {
  const re = new RegExp(`^\\s*<g\\b[^>]*\\bid="${groupId}"[^>]*>([\\s\\S]*)<\\/g>\\s*$`, "i");
  const m = body.match(re);
  return m ? trimBlankEdgeLines(m[1]) : trimBlankEdgeLines(body);
}

function buildCanonicalSvg(viewBox, ariaLabel, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none" role="img" aria-label="${ariaLabel}">\n${reindent(body, 2)}\n</svg>\n`;
}

function buildEndorsementSvg(wordmarkInner, color, ariaLabel) {
  const coloredWordmark =
    color === "currentColor" ? wordmarkInner : applySolidColor(wordmarkInner, color);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 78" fill="none" role="img" aria-label="${ariaLabel}">
  <g id="prefix-by" opacity="0.68" transform="translate(11.5, 0.5)">
    <g id="letter-b">
      <path d="M2 20V57.5" stroke="${color}" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M2 45.5C2 38.5 6 33.5 11.4 33.5C16.8 33.5 20.5 38.5 20.5 45.5C20.5 52.5 16.8 57.5 11.4 57.5C6 57.5 2 52.5 2 45.5Z" stroke="${color}" stroke-width="4.4" stroke-linejoin="round"/>
    </g>
    <g id="letter-y" transform="translate(27.5, 0)">
      <path d="M1 34L9.5 57M18.5 34L8.2 63.5C6.8 67.2 4.6 69 1.5 69" stroke="${color}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
  <g id="meguustudio-wordmark" transform="translate(71.5, 0)">
${reindent(coloredWordmark, 4)}
  </g>
</svg>
`;
}

function buildFaviconSvg(markBody) {
  const cssDrivenBody = markBody.replace(/\sfill="currentColor"/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <style>
    path { fill: ${LIGHT.brand.primary}; }
    @media (prefers-color-scheme: dark) {
      path { fill: ${DARK.brand.primary}; }
    }
  </style>
${reindent(cssDrivenBody, 2)}
</svg>
`;
}

function buildAvatarSvg(markBody) {
  const groupDrivenBody = markBody.replace(/\sfill="currentColor"/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none" role="img" aria-label="Meguustudio Avatar">
  <rect width="512" height="512" fill="${DARK.bg.canvas}"/>
  <g transform="translate(96, 96) scale(5)" fill="${DARK.brand.primary}">
${reindent(groupDrivenBody, 4)}
  </g>
</svg>
`;
}

function buildOgCardSvg(wordmarkInner, wordmarkViewBox) {
  const parts = wordmarkViewBox.split(/\s+/).map(Number);
  const vbWidth = parts.length === 4 && Number.isFinite(parts[2]) ? parts[2] : 374;
  const scale = 2.15;
  const tx = Math.round((OG_WIDTH - vbWidth * scale) / 2);
  const darkWordmark = applySolidColor(wordmarkInner, DARK.brand.primary);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" fill="none" role="img" aria-label="Meguustudio Social Preview">
  <defs>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" stroke="${DARK.bg.elevated}" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="${DARK.bg.canvas}"/>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#grid)" opacity="0.65"/>
  <rect x="64" y="64" width="1152" height="512" rx="20" fill="${DARK.bg.surface}" fill-opacity="0.82" stroke="${DARK.border.subtle}" stroke-width="1.5"/>
  <g id="hero-wordmark-w4" transform="translate(${tx}, 212) scale(${scale})">
${reindent(darkWordmark, 4)}
  </g>
  <line x1="128" y1="476" x2="1152" y2="476" stroke="${DARK.border.subtle}" stroke-width="1.5"/>
  <text x="128" y="524" fill="${DARK.text.secondary}" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18">meguustudio.tech</text>
  <text x="1152" y="524" text-anchor="end" fill="${DARK.text.muted}" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18">github.com/meguustudio</text>
</svg>
`;
}

function findHeadlessBrowser() {
  for (const candidate of BROWSER_CANDIDATES) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function readPngDimensions(pngPath) {
  const buf = readFileSync(pngPath);
  const sig = buf.subarray(0, 8).toString("hex");
  if (sig !== "89504e470d0a1a0a") {
    throw new Error(`Invalid PNG signature in ${pngPath}`);
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function connectCdp(wsUrl) {
  return new Promise((resolveConn, rejectConn) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();

    ws.addEventListener("open", () => {
      resolveConn({
        send(method, params = {}, sessionId) {
          return new Promise((resolveMsg, rejectMsg) => {
            const id = nextId++;
            pending.set(id, { resolve: resolveMsg, reject: rejectMsg });
            const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
            ws.send(JSON.stringify(payload));
          });
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) {
          rej(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
        } else {
          res(msg.result);
        }
      }
    });

    ws.addEventListener("error", (err) => rejectConn(err));
  });
}

async function renderOgCardPng(ogSvg, outPath) {
  const browser = findHeadlessBrowser();
  if (!browser) {
    throw new Error(
      "No Chromium/Chrome/Edge executable found to render public/og-card.png. Set CHROME_PATH or pass --skip-png.",
    );
  }

  const fontFile = join(
    ROOT,
    "node_modules",
    "@fontsource-variable",
    "jetbrains-mono",
    "files",
    "jetbrains-mono-latin-wght-normal.woff2",
  );
  const fontFaceCss = existsSync(fontFile)
    ? `@font-face { font-family: 'JetBrains Mono'; font-style: normal; font-weight: 100 800; src: url('file:///${fontFile.replaceAll("\\", "/")}') format('woff2'); }`
    : "";

  const workDir = mkdtempSync(join(tmpdir(), "meguustudio-og-"));
  const profileDir = join(workDir, "profile");
  const htmlPath = join(workDir, "og-render.html");

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  ${fontFaceCss}
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${OG_WIDTH}px; height: ${OG_HEIGHT}px; overflow: hidden; background: ${DARK.bg.canvas}; }
  svg { display: block; width: ${OG_WIDTH}px; height: ${OG_HEIGHT}px; }
</style>
</head>
<body>${ogSvg}</body>
</html>`;

  writeFileSync(htmlPath, html, "utf8");

  const child = spawn(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--remote-debugging-port=0",
      `--user-data-dir=${profileDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );

  let cdp;
  try {
    const wsUrl = await new Promise((resolveUrl, rejectUrl) => {
      let stderrBuf = "";
      const timer = setTimeout(
        () => rejectUrl(new Error("Timed out waiting for headless browser DevTools endpoint.")),
        10000,
      );
      child.stderr.on("data", (chunk) => {
        stderrBuf += chunk.toString("utf8");
        const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (match) {
          clearTimeout(timer);
          resolveUrl(match[1]);
        }
      });
      child.on("exit", (code) => {
        clearTimeout(timer);
        rejectUrl(new Error(`Browser exited prematurely with code ${code}: ${stderrBuf}`));
      });
    });

    cdp = await connectCdp(wsUrl);
    const { targetId } = await cdp.send("Target.createTarget", {
      url: `file:///${htmlPath.replaceAll("\\", "/")}`,
    });
    const { sessionId } = await cdp.send("Target.attachToTarget", {
      targetId,
      flatten: true,
    });

    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width: OG_WIDTH, height: OG_HEIGHT, deviceScaleFactor: 1, mobile: false },
      sessionId,
    );
    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send(
      "Runtime.evaluate",
      {
        expression:
          "new Promise((r) => { const done = () => document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(r))); if (document.readyState === 'complete') done(); else window.addEventListener('load', done, { once: true }); })",
        awaitPromise: true,
      },
      sessionId,
    );

    const { data } = await cdp.send(
      "Page.captureScreenshot",
      {
        format: "png",
        clip: { x: 0, y: 0, width: OG_WIDTH, height: OG_HEIGHT, scale: 1 },
      },
      sessionId,
    );

    writeFileSync(outPath, Buffer.from(data, "base64"));
    await cdp.send("Browser.close").catch(() => {});
  } finally {
    cdp?.close();
    if (child.exitCode === null) {
      child.kill();
      await new Promise((res) => {
        const timer = setTimeout(res, 1500);
        child.once("exit", () => {
          clearTimeout(timer);
          res();
        });
      });
    }
    try {
      rmSync(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // Best-effort temp cleanup on Windows file locks.
    }
  }

  const dims = readPngDimensions(outPath);
  if (dims.width !== OG_WIDTH || dims.height !== OG_HEIGHT) {
    throw new Error(
      `Expected ${OG_WIDTH}x${OG_HEIGHT} PNG, got ${dims.width}x${dims.height} at ${outPath}`,
    );
  }
}

async function main() {
  const skipPng = process.argv.includes("--skip-png");

  const markPath = join(ASSETS_DIR, "logo-mark.svg");
  const wordmarkPath = join(ASSETS_DIR, "logo-wordmark.svg");

  const mark = extractSvgParts(readFileSync(markPath, "utf8"), "0 0 64 64");
  const wordmark = extractSvgParts(readFileSync(wordmarkPath, "utf8"), "0 0 374 78");
  const wordmarkInner = unwrapOuterGroup(wordmark.body, "meguustudio-wordmark");
  const wordmarkWrapped = `<g id="meguustudio-wordmark">\n${reindent(wordmarkInner, 2)}\n</g>`;

  const outputs = new Map([
    [markPath, buildCanonicalSvg(mark.viewBox, "Meguustudio Logomark", mark.body)],
    [
      join(ASSETS_DIR, "logo-mark-dark.svg"),
      buildCanonicalSvg(
        mark.viewBox,
        "Meguustudio Logomark (Dark Theme)",
        applySolidColor(mark.body, DARK.brand.primary),
      ),
    ],
    [
      join(ASSETS_DIR, "logo-mark-light.svg"),
      buildCanonicalSvg(
        mark.viewBox,
        "Meguustudio Logomark (Light Theme)",
        applySolidColor(mark.body, LIGHT.brand.primary),
      ),
    ],
    [wordmarkPath, buildCanonicalSvg(wordmark.viewBox, "Meguustudio", wordmarkWrapped)],
    [
      join(ASSETS_DIR, "logo-wordmark-dark.svg"),
      buildCanonicalSvg(
        wordmark.viewBox,
        "Meguustudio (Dark Theme)",
        applySolidColor(wordmarkWrapped, DARK.brand.primary),
      ),
    ],
    [
      join(ASSETS_DIR, "logo-wordmark-light.svg"),
      buildCanonicalSvg(
        wordmark.viewBox,
        "Meguustudio (Light Theme)",
        applySolidColor(wordmarkWrapped, LIGHT.brand.primary),
      ),
    ],
    [
      join(ASSETS_DIR, "by-meguustudio.svg"),
      buildEndorsementSvg(wordmarkInner, "currentColor", "by Meguustudio"),
    ],
    [
      join(ASSETS_DIR, "by-meguustudio-dark.svg"),
      buildEndorsementSvg(wordmarkInner, DARK.brand.primary, "by Meguustudio (Dark Theme)"),
    ],
    [
      join(ASSETS_DIR, "by-meguustudio-light.svg"),
      buildEndorsementSvg(wordmarkInner, LIGHT.brand.primary, "by Meguustudio (Light Theme)"),
    ],
    [join(ASSETS_DIR, "favicon.svg"), buildFaviconSvg(mark.body)],
    [join(PUBLIC_DIR, "favicon.svg"), buildFaviconSvg(mark.body)],
    [join(ASSETS_DIR, "avatar-github.svg"), buildAvatarSvg(mark.body)],
  ]);

  const ogSvg = buildOgCardSvg(wordmarkInner, wordmark.viewBox);
  outputs.set(join(ASSETS_DIR, "og-card-template.svg"), ogSvg);

  for (const [filePath, content] of outputs) {
    writeFileSync(filePath, content, "utf8");
  }

  const ogPngPath = join(PUBLIC_DIR, "og-card.png");
  if (!skipPng) {
    await renderOgCardPng(ogSvg, ogPngPath);
  }

  console.log(
    `Synced ${outputs.size} SVG files${skipPng ? "" : ` and rendered ${OG_WIDTH}x${OG_HEIGHT} public/og-card.png`}.`,
  );
}

await main();
