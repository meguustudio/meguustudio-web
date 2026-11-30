# Meguustudio Web & Brand Kit — Project Agent Rules

## Scope
Repository for **Meguustudio**'s root brand kit (`brand/`) and official web hub (`meguustudio.tech`, deployed on **Cloudflare Pages**).

## Mandatory Brand & OPSEC Guardrails
1. **Zero-PII Air-Gap**: NEVER commit personal legal names, personal emails, phone numbers, home/city addresses, university IDs, or personal local filesystem paths anywhere in code, git commits, SVG metadata, or docs.
   - Public Organization: `Meguustudio` (always 1 word, capital `M`)
   - Public Maintainer: `isostra <isostra@meguustudio.tech>`
   - Public Contacts: `contact@meguustudio.tech`, `security@meguustudio.tech`
2. **Endorsed Brand Architecture**: Follow `brand/BRAND_GUIDELINES.md` and `brand/tokens.json` as the single source of truth.
   - Root UI uses *Precision Gallery* neutrals (Obsidian Dark `#090C10` & Alabaster Light `#F8FAFC`).
   - Products pair cleanly via `<Product> — by Meguustudio` with their own standalone icon and signature accent color.
3. **v1 Content Boundary**: `meguustudio.tech` v1 showcases **Studio Identity + Independent Products + Privacy/Security Root** (`EN` default + `ID` toggle, Light/Dark themes). Do not include unrelated private/local client work.
4. **Zero-Cost & Zero-Telemetry**: Keep static/edge architecture `$0`/month with zero third-party tracking scripts or invasive analytics.
5. **Licensing**: Default code/assets adhere to studio licensing terms (`Copyright (c) 2026 Meguustudio`), with explicit brand/trademark protection against unofficial impersonation.

## Recommended On-Demand Plugins (Switchboard)
- Enable Cloudflare or frontend UI plugins on demand via Antigravity Plugins Manager when entering Stage 3 (Website build & Cloudflare Pages deployment).
