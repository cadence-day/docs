import fs from "node:fs";
import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import codeTheme from "./src/prismTheme";

// One docs version per app release, newest first (versions.json, written by `npm run cut-version`).
// The newest is the default at /docs; the live files in docs/ are "Next", the unreleased docs, at /docs/next.
const versions: string[] = fs.existsSync("versions.json") ? JSON.parse(fs.readFileSync("versions.json", "utf8")) : [];
const LOCALES = ["en", "ar", "da", "de", "el", "es", "fr", "he", "hi", "id", "ja", "nl", "pl", "sv", "zh"];
const LABELS: Record<string, { label: string; direction?: "rtl" }> = {
  en: { label: "English" },
  ar: { label: "العربية", direction: "rtl" },
  da: { label: "Dansk" },
  de: { label: "Deutsch" },
  el: { label: "Ελληνικά" },
  es: { label: "Español" },
  fr: { label: "Français" },
  he: { label: "עברית", direction: "rtl" },
  hi: { label: "हिन्दी" },
  id: { label: "Bahasa Indonesia" },
  ja: { label: "日本語" },
  nl: { label: "Nederlands" },
  pl: { label: "Polski" },
  sv: { label: "Svenska" },
  zh: { label: "中文" },
};

// The website's own links (cadence-day/landing lib/site.ts)
const WEBSITE = "https://cadence.day";
const JOURNAL = `${WEBSITE}/journal`;
// Opens the iPhone app when it is installed, the web app otherwise
const WEB_APP = "https://app.cadence.day";
const APP_STORE =
  "https://apps.apple.com/app/cadence-hourly-life-tracker/id6763489182";
const DISCORD = "https://discord.gg/cW9gCRA6Kn";

const config: Config = {
  title: "Cadence Docs",
  tagline: "Track your time, understand your rhythms, live intentionally",
  favicon: "img/icon.png",

  future: {
    v4: true,
  },

  url: process.env.CADENCE_DOCS_BASE_URL || "http://localhost:3000",

  baseUrl: "/",

  // English plus the 14 languages of the app. Untranslated pages (the developer docs) show in English.
  i18n: {
    defaultLocale: "en",
    locales: LOCALES,
    localeConfigs: Object.fromEntries(LOCALES.map((l) => [l, { ...LABELS[l], htmlLang: l }])),
  },

  organizationName: "cadence-day",
  projectName: "docs",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  plugins: ["./src/plugins/sections.ts"],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "docs",
          editUrl: ({ locale, versionDocsDirPath, docPath }) =>
            locale === "en"
              ? `https://github.com/cadence-day/docs/edit/main/${versionDocsDirPath}/${docPath}`
              : `https://github.com/cadence-day/docs/edit/main/i18n/${locale}/docusaurus-plugin-content-docs/current/${docPath}`,
          ...(versions.length > 0 && {
            lastVersion: versions[0],
            versions: {
              current: { label: "Next", path: "next", banner: "unreleased" },
              ...Object.fromEntries(versions.map((v) => [v, { label: v, banner: v === versions[0] ? "none" : "unmaintained" }])),
            },
          }),
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/cadence-social-card.png",
    metadata: [
      { name: "theme-color", content: "rgb(24,24,27)" },
      {
        name: "keywords",
        content:
          "cadence, time tracking, activity tracking, productivity, reflection, self-awareness",
      },
      {
        name: "description",
        content:
          "Learn how to use Cadence.day - track your time, understand your rhythms, and live more intentionally.",
      },
    ],

    colorMode: {
      defaultMode: "dark",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },

    algolia: {
      appId: "QYNNN8YBZD",
      apiKey: "ae3c21956a4ee3a8f161fea63ad25a2a",
      indexName: "cadence-docs",
      contextualSearch: true,
      searchParameters: {},
      searchPagePath: "search",
      insights: false,
    },

    navbar: {
      title: "Cadence",
      logo: {
        // The header shows the wordmark only; this sets where it goes
        alt: "",
        src: "img/mark.svg",
        href: WEBSITE,
        target: "_self",
      },
      items: [
        {
          to: "/",
          label: "Docs",
          position: "left",
          className: "nav-docs",
          activeBaseRegex: "^(/[a-z]{2})?/$",
        },
        {
          type: "docSidebar",
          sidebarId: "faqSidebar",
          position: "left",
          label: "FAQ",
        },
        {
          type: "docSidebar",
          sidebarId: "featuresSidebar",
          position: "left",
          label: "Features",
        },
        {
          type: "docSidebar",
          sidebarId: "developersSidebar",
          position: "left",
          label: "Developers",
        },
        {
          href: JOURNAL,
          label: "Journal",
          position: "left",
          target: "_self",
        },
        {
          href: "https://github.com/cadence-day-dev",
          label: "GitHub",
          position: "right",
        },
        {
          type: "search",
          position: "right",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
          dropdownActiveClassDisabled: true,
        },
        {
          type: "localeDropdown",
          position: "right",
        },
        {
          href: WEB_APP,
          label: "Open Cadence",
          position: "right",
          target: "_self",
        },
        {
          href: APP_STORE,
          label: "Download on iOS",
          position: "right",
          className: "appstore",
        },
      ],
    },

    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            { label: "Getting Started", to: "/docs/intro" },
            { label: "Features", to: "/docs/features/activity-tracking" },
            { label: "FAQ", to: "/docs/faq/general" },
            { label: "Developers", to: "/docs/developers/getting-started" },
          ],
        },
        {
          title: "Cadence",
          items: [
            { label: "Website", href: WEBSITE },
            { label: "Journal", href: JOURNAL },
            { label: "Support", href: `${WEBSITE}/support` },
            { label: "Open Cadence", href: WEB_APP },
            { label: "Download App", href: APP_STORE },
          ],
        },
        {
          title: "Community",
          items: [
            { label: "Discord", href: DISCORD },
            { label: "Instagram", href: "https://instagram.com/cadencedotday" },
            { label: "X (Twitter)", href: "https://x.com/cadencedotday" },
            { label: "GitHub", href: "https://github.com/cadence-day-dev" },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/company/cadence-day",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            { label: "Privacy Policy", to: "/docs/legal/privacy" },
            { label: "Terms of Service", to: "/docs/legal/terms" },
            { label: "EULA", to: "/docs/legal/eula" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Cadence · Berlin, New York, Copenhagen, Singapore`,
    },

    prism: {
      theme: codeTheme,
      darkTheme: codeTheme,
      additionalLanguages: ["bash", "json", "typescript", "javascript"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
