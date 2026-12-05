export interface DirectoryItem {
  label: string;
  target: string;
  href: string;
  external: boolean;
}

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    caption: string;
    content: string;
  };
}

export interface SiteCopy {
  locale: "en" | "id";
  htmlLang: string;
  skipToContent: string;
  meta: {
    siteName: string;
    defaultDescription: string;
    homeTitle: string;
    privacyTitle: string;
    privacyDescription: string;
    securityTitle: string;
    securityDescription: string;
  };
  nav: {
    homeAriaLabel: string;
    privacy: string;
    security: string;
    switchLocaleLabel: string;
    themeToggleLabel: string;
    themeToLight: string;
    themeToDark: string;
  };
  colophon: {
    domain: string;
    maintainerPrefix: string;
    copyright: string;
  };
  home: {
    wordmarkSrTitle: string;
    directoryLabel: string;
    directory: DirectoryItem[];
  };
  privacy: {
    title: string;
    updatedLabel: string;
    updatedDate: string;
    updatedIso: string;
    canonicalDisplay: string;
    sections: PolicySection[];
    contactPrompt: string;
  };
  security: {
    title: string;
    updatedLabel: string;
    updatedDate: string;
    updatedIso: string;
    canonicalDisplay: string;
    sections: PolicySection[];
    referencesHeading: string;
    references: { label: string; href: string; external: boolean }[];
  };
}

export const en: SiteCopy = {
  locale: "en",
  htmlLang: "en",
  skipToContent: "Skip to content",
  meta: {
    siteName: "Meguustudio",
    defaultDescription: "Independent software and digital craft studio.",
    homeTitle: "Meguustudio",
    privacyTitle: "Privacy Policy · Meguustudio",
    privacyDescription: "How Meguustudio websites and official applications handle privacy.",
    securityTitle: "Security Policy · Meguustudio",
    securityDescription: "How to report security issues and verify official Meguustudio releases.",
  },
  nav: {
    homeAriaLabel: "Meguustudio home",
    privacy: "Privacy",
    security: "Security",
    switchLocaleLabel: "Switch language to Indonesian",
    themeToggleLabel: "Toggle color theme",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },
  colophon: {
    domain: "meguustudio.tech",
    maintainerPrefix: "Maintained by",
    copyright: "Copyright © 2026 Meguustudio",
  },
  home: {
    wordmarkSrTitle: "Meguustudio",
    directoryLabel: "Studio directory",
    directory: [
      {
        label: "GitHub",
        target: "github.com/meguustudio",
        href: "https://github.com/meguustudio",
        external: true,
      },
      {
        label: "Contact",
        target: "contact@meguustudio.tech",
        href: "mailto:contact@meguustudio.tech",
        external: true,
      },
      {
        label: "Privacy",
        target: "/privacy",
        href: "/privacy",
        external: false,
      },
      {
        label: "Security",
        target: "/security",
        href: "/security",
        external: false,
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updatedLabel: "Updated",
    updatedDate: "5 December 2026",
    updatedIso: "2026-12-05",
    canonicalDisplay: "meguustudio.tech/privacy",
    sections: [
      {
        heading: "What this covers",
        paragraphs: [
          "This policy applies to meguustudio.tech and official apps or web tools published by Meguustudio, unless a specific product includes an additional notice.",
        ],
      },
      {
        heading: "No tracking or ads",
        paragraphs: [
          "Meguustudio websites and apps do not include third-party advertising, do not sell personal data, and do not track how you browse or use our tools.",
        ],
      },
      {
        heading: "Your preferences stay on your device",
        paragraphs: [
          "Choices such as Light or Dark appearance on this site, as well as settings inside our apps, are saved directly on your own device and are never sent back to us.",
        ],
      },
      {
        heading: "How pages and public data load",
        paragraphs: [
          "This website is delivered through Cloudflare so pages load reliably and stay protected from abusive traffic. Cloudflare handles routine connection details needed to send the page under its own privacy terms. Meguustudio does not maintain separate visitor logs or user profiles.",
          "When a specific Meguustudio app displays public maps or public reference data, those upstream data sources are credited openly inside the app.",
        ],
      },
      {
        heading: "When you contact us",
        paragraphs: [
          "If you send a message to contact@meguustudio.tech or security@meguustudio.tech, we use your message only to reply to your inquiry or address the issue you reported.",
        ],
      },
      {
        heading: "Updates and questions",
        paragraphs: [
          "Any future changes will be posted on this page with an updated date. Questions can be sent anytime to contact@meguustudio.tech.",
        ],
      },
    ],
    contactPrompt: "contact@meguustudio.tech",
  },
  security: {
    title: "Security Policy",
    updatedLabel: "Updated",
    updatedDate: "5 December 2026",
    updatedIso: "2026-12-05",
    canonicalDisplay: "meguustudio.tech/security",
    sections: [
      {
        heading: "Reporting a security issue",
        paragraphs: [
          "If you notice a bug that could affect user safety or privacy in any Meguustudio app or website, please report it privately rather than posting it in public issues.",
          "Send details to security@meguustudio.tech, or use GitHub’s private vulnerability report option on the affected repository under github.com/meguustudio. Include which app or page is affected, your device or browser, and simple steps to reproduce the issue.",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "Meguustudio is an independent studio. We aim to confirm receipt within 72 hours, assess the impact within 7 days, and coordinate a fix before sharing public details. Let us know if you would like credit under your chosen name or handle.",
        ],
      },
      {
        heading: "Checking that a download is official",
        paragraphs: [
          "Official software is published only through github.com/meguustudio and our listed distribution channels. Releases include a SHA256SUMS.txt verification file so anyone who wants to double-check a download before installing can confirm it matches the original release.",
        ],
        codeBlock: {
          caption: "Optional checksum verification",
          content: `# Linux / macOS
sha256sum -c SHA256SUMS.txt

# Windows PowerShell
Get-FileHash .\\<filename> -Algorithm SHA256`,
        },
      },
      {
        heading: "Unofficial copies",
        paragraphs: [
          "Open-source code may be inspected or modified under its license, while the Meguustudio name, logomark, and official app identities remain reserved so people can always distinguish official releases from third-party copies.",
        ],
      },
    ],
    referencesHeading: "References",
    references: [
      {
        label: "SECURITY.md on GitHub",
        href: "https://github.com/meguustudio/.github/blob/main/SECURITY.md",
        external: true,
      },
      {
        label: "Brand and fork policy (TRADEMARKS.md)",
        href: "https://github.com/meguustudio/.github/blob/main/TRADEMARKS.md",
        external: true,
      },
      {
        label: "/.well-known/security.txt",
        href: "/.well-known/security.txt",
        external: false,
      },
    ],
  },
};
