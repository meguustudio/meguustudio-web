# Meguustudio — Root Brand Guidelines

> **Version**: `1.0.0` (Stage 1 Locked)  
> **Scope**: Canonical root identity for `meguustudio.tech`, `github.com/meguustudio`, and all endorsed products.  
> **Machine-Readable Tokens**: [`tokens.json`](./tokens.json) · **Master Assets**: [`assets/`](./assets/)

---

## 1. Brand Core

- **Official Name**: **`Meguustudio`** — always written as **one word** with a capital `M` in prose.
  - Technical slug / handle: `meguustudio`
  - Display lockup: `Meguustudio` (or uppercase `MEGUUSTUDIO` with `+0.08em` tracking in technical metadata bars).
- **No Marketing Slogan (Zero-Tagline Policy)**: The Meguustudio logomark and wordmark stand cleanly on their own without a slogan underneath. Let the software and visual craft speak.
- **Plain Factual Descriptor** *(only where a platform explicitly requires a bio or `<meta name="description">`)*:
  - **EN (Primary)**: *Independent software & digital craft studio.*
  - **ID (Secondary)**: *Studio perangkat lunak & kreasi digital independen.*
- **Voice & Tone**: Crisp, transparent, technically accurate, zero marketing hype, zero dark patterns, respectful of user agency.

---

## 2. Design Philosophy — *Precision Gallery, Flexible Art*

Meguustudio operates on a deliberate two-tier aesthetic principle:

1. **Root Studio = Precision Gallery (Pure Monochrome)**  
   The parent studio (`meguustudio.tech`, org profile, documentation, endorsement marks) uses **Pure Monochrome** (`#F8FAFC` on Obsidian Dark `#090C10`; `#090C10` on Alabaster Light `#F8FAFC`). Like a modern gallery wall, a disciplined neutral root never competes visually with any product or creative experiment.
2. **Products & Creative Works = Flexible Art (Freedom of Choice)**  
   Individual products and Creative House works are never forced into one rigid mood. Security tools ship with crisp dark/light precision defaults while embracing user customization (adaptive themes, user accents, freedom of choice), and digital creative works explore freely—framed cleanly by the standalone **`by Meguustudio`** signature.

---

## 3. Master Logomark, Bespoke Wordmark & Asset Suite

- **Logomark (`logo-mark.svg`)**: Mirrored `30°` architectural `M`-wings (`3px` optical corner radius) framing a centered **4-point Astraea equilibrium star** at exact `(32, 32)` on a `64×64` grid.
- **Custom Vector Wordmark (`W4 — Integrated Mark-as-M`)**: Pure `<path>` SVG logotype (zero system-font fallback) where the `M`-Astraea emblem directly forms the initial `M`, paired with custom geometric `eguustudio` strokes and an Astraea star tittle on `i`. Every letter is grouped into named `<g id="letter-...">` layers for direct editing in **Inkscape**, **Figma**, **Penpot**, or **Illustrator**.

| File | Purpose | Variant / Specs |
| :--- | :--- | :--- |
| [`assets/logo-mark.svg`](./assets/logo-mark.svg) | Canonical inline SVG mark | `64×64`, `fill="currentColor"` |
| [`assets/logo-mark-dark.svg`](./assets/logo-mark-dark.svg) | Standalone mark (dark surfaces) | `64×64`, `#F8FAFC` direct hex |
| [`assets/logo-mark-light.svg`](./assets/logo-mark-light.svg) | Standalone mark (light surfaces) | `64×64`, `#090C10` direct hex |
| [`assets/logo-wordmark.svg`](./assets/logo-wordmark.svg) | Canonical W4 pure-path wordmark | `374×78`, `currentColor`, named layers |
| [`assets/logo-wordmark-dark.svg`](./assets/logo-wordmark-dark.svg) | W4 wordmark (dark UI / README) | `374×78`, `#F8FAFC` direct hex |
| [`assets/logo-wordmark-light.svg`](./assets/logo-wordmark-light.svg) | W4 wordmark (light UI / docs) | `374×78`, `#090C10` direct hex |
| [`assets/by-meguustudio.svg`](./assets/by-meguustudio.svg) | Canonical `by Meguustudio` badge | `448×78`, `currentColor`, pure `<path>` |
| [`assets/by-meguustudio-dark.svg`](./assets/by-meguustudio-dark.svg) | Endorsement badge (dark About / README) | `448×78`, `#F8FAFC` direct hex |
| [`assets/by-meguustudio-light.svg`](./assets/by-meguustudio-light.svg) | Endorsement badge (light About / docs) | `448×78`, `#090C10` direct hex |
| [`assets/favicon.svg`](./assets/favicon.svg) | Adaptive browser favicon | Auto-switches `#090C10` / `#F8FAFC` via `prefers-color-scheme` |
| [`assets/avatar-github.svg`](./assets/avatar-github.svg) | GitHub Org / profile avatar | `512×512`, `#090C10` canvas, circle & squircle safe |
| [`assets/og-card-template.svg`](./assets/og-card-template.svg) | Social & GitHub repo preview template | `1280×640`, Obsidian grid + pure-path W4 hero |

*(Historical design exploration sketches remain archived in `concepts/`.)*

---

## 4. Brand Architecture — Endorsed Brand (`by Meguustudio`)

Every independent product belongs to the Meguustudio family via the **Endorsed Brand** model:

- **Endorsement Pattern**: `<Product Name> — by Meguustudio` (or `Crafted by Meguustudio` in About screens).
- **Icon Separation Rule**: Meguustudio's logomark stands independently. It is **not** forced inside each product's app icon; instead, it appears cleanly alongside the product name in headers, About screens, READMEs, and showcase cards.
- **Product Naming Convention**: Prefer concise, evocative, single-word **archetypal / classical / mythic** names (e.g., `Cronus`, `Purgatory`) that convey clear purpose without generic descriptive bloat.

### Inheritance Matrix

| Dimension | Fixed from Meguustudio Root | Customizable by Product |
| :--- | :--- | :--- |
| **Copyright & Attribution** | `Copyright (c) 2026 Meguustudio` (`LICENSE`); maintainer `isostra <isostra@meguustudio.tech>` | Required third-party `NOTICE` entries |
| **Technical Namespace** | `tech.meguustudio.<slug>` + `github.com/meguustudio/<slug>` | Product slug & internal package structure |
| **Visual Foundation** | Neutral Dark (`Obsidian`) & Light (`Alabaster`) surfaces, hairline borders, ink hierarchy, Pure Monochrome `by Meguustudio` mark, OFL typography pairing, spacing/radius scale | **1 Signature Accent Color**, standalone product icon/emblem, platform UI idiom (Material 3 / Iced / Qt), user theme options |
| **Trust & Governance** | Org `.github` templates, `SECURITY.md` (`security@meguustudio.tech`), Zero-Telemetry Privacy Policy (`meguustudio.tech/privacy`), `SHA256SUMS.txt` release manifests, Android signing DN (`CN=Meguustudio, O=Meguustudio`) | License chosen from Studio License Policy |
| **Web & Discovery** | Canonical URL `meguustudio.tech/products/<slug>`, `1280×640` social preview grammar, README badge layout | Feature copy, screenshots, changelogs |

---

## 5. Visual System Summary

All exact hex codes, spacing, radius, and typography tokens live in [`tokens.json`](./tokens.json).

- **Root Brand Accent**: **Pure Monochrome** (`#F8FAFC` on dark / `#090C10` on light)
- **Obsidian Dark Neutrals**: Canvas `#090C10` · Surface `#11161D` · Elevated `#171E27` · Border `#222B36` / `#2D3746` · Text `#E6EDF3` / `#8B949E`
- **Alabaster Light Neutrals**: Canvas `#F8FAFC` · Surface `#FFFFFF` · Elevated `#F1F5F9` · Border `#E2E8F0` / `#CBD5E1` · Text `#0F172A` / `#475569`
- **Typography (100% SIL OFL 1.1 — Free for Web & Native Bundling)**:
  - **Display / Headings**: `Space Grotesk`
  - **Body / UI**: `Inter`
  - **Code / Technical / Checksums**: `JetBrains Mono`
- **Product Signature Accent Registry**:
  - `Cronus` — **Signal Emerald** (`#2EE59D` dark / `#059669` light)
  - `Purgatory` — **Primary Cobalt** (`#3B82F6` dark / `#2563EB` light)
  - `Kameleon` *(rename pending)* — **Stealth Violet** (`#A78BFA` dark / `#7C3AED` light)
  - `LootRadar` *(rename pending)* — **Beacon Amber** (`#F59E0B` dark / `#D97706` light)

---

## 6. Licensing, Legal & Anti-Impersonation Policy

- **Current Baseline (Active End-User Products)**: **GPL Family** (`GPL-3.0-or-later` for offline/local-first native apps; `AGPL-3.0-or-later` where network-service copyleft applies) to prevent unauthorized closed-source cloning while keeping studio-owned code eligible for future dual-licensing.
- **Extensible License Pool**: Meguustudio's licensing policy is intentionally open-ended. Future libraries, templates, SDKs, or commercial offerings may adopt **`Apache-2.0`** (preferred permissive license for its explicit patent and trademark clauses), **`MIT`**, **Dual-Licensing**, or **Proprietary / Commercial** terms as each product requires.
- **Mandatory Protections**:
  1. **"AS IS" Disclaimer**: All system-level, cleaning, security, and network tools ship with clear *No Warranty / AS IS* terms.
  2. **Brand & Fork Integrity**: Open-source licenses grant rights to the source code—**not** to the `Meguustudio` name, logomark, or official product names/icons. Unofficial forks must clearly rebrand so users are never misled about official signed binaries.

---

## 7. Product Onboarding Checklist (Before Public Release)

Every product published under `github.com/meguustudio` must verify:

- [ ] Package / App ID follows `tech.meguustudio.<slug>` (Android `applicationId`, Windows `AppUserModelID` & `CompanyName = Meguustudio`).
- [ ] `LICENSE` states `Copyright (c) 2026 Meguustudio`; maintainer metadata uses `isostra <isostra@meguustudio.tech>` with zero personal PII.
- [ ] About screen displays Product Icon, Version, `Crafted by Meguustudio`, License, and links to `meguustudio.tech/products/<slug>`, `meguustudio.tech/privacy`, and `security@meguustudio.tech`.
- [ ] Release assets include `SHA256SUMS.txt` and clean release signing (`CN=Meguustudio, O=Meguustudio` for Android APKs; signed git tags by `isostra`).
- [ ] Repository has a `1280×640` OpenGraph social preview aligned with Root grammar and inherits org-wide `SECURITY.md`.
