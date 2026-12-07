# meguustudio-web

Root brand kit and official static website for [Meguustudio](https://meguustudio.tech).

## Structure

- `brand/` — Canonical root brand guidelines (`v1.0.0`), machine-readable design tokens (`tokens.json`), and pure-path SVG master assets.
- `src/` — Static Astro + Tailwind CSS v4 source for `meguustudio.tech` (`EN` default and `ID` routes, Dark and Light themes, self-hosted SIL OFL fonts).
- `public/` — Static root assets (`favicon.svg`, `og-card.png`, `_headers`, `robots.txt`, `.well-known/security.txt`, and `theme-init.js`).
- `tests/` — Route parity, strict CSP, zero-telemetry, and OPSEC build verification tests.

## Local Development

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Run checks and production build:

```bash
npm run brand:sync
npm run check
npm run preview
```

## Licensing and Brand Policy

Website source code is licensed under the **MIT License** (see [`LICENSE`](./LICENSE)). Machine-readable design tokens in `brand/tokens.json` are released under `CC0-1.0`.

Open-source licenses apply to code, not to the `Meguustudio` name, logomark, wordmark, or official product identities. See [`TRADEMARKS.md`](https://github.com/meguustudio/.github/blob/main/TRADEMARKS.md) for brand and fork guidelines.

## Contact

- General and brand inquiries: `contact@meguustudio.tech`
- Security reports: `security@meguustudio.tech` (see [`SECURITY.md`](https://github.com/meguustudio/.github/blob/main/SECURITY.md))
