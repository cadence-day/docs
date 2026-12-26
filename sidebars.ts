import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // FAQ sidebar - all FAQ pages
  faqSidebar: [
    {
      type: "category",
      label: "Frequently Asked Questions",
      items: [
        "faq/general",
        "faq/cadence-pro",
        "faq/activities",
        "faq/notes",
        "faq/calendar",
        "faq/insights",
        "faq/sync-and-devices",
        "faq/location-health",
        "faq/encryption",
        "faq/troubleshooting",
      ],
    },
  ],

  // Features sidebar - feature guides
  featuresSidebar: [
    {
      type: "category",
      label: "Feature Guides",
      items: [
        "features/activity-tracking",
        "features/timeline-calendar",
        "features/note-taking",
        "features/trackers",
        "features/analytics",
        "features/extensions",
        "features/connected-ai-apps",
        "features/guest-mode",
        "features/privacy-security",
      ],
    },
  ],
  // Developers sidebar - building extensions
  developersSidebar: [
    {
      type: "category",
      label: "Developers",
      items: [
        "developers/getting-started",
        {
          type: "category",
          label: "Build an extension",
          items: [
            "developers/extensions/overview",
            "developers/extensions/create-cadence-extension",
            "developers/extensions/quick-start",
            "developers/extensions/manifest",
            "developers/extensions/primitives",
            "developers/extensions/worked-example-calendar",
            "developers/extensions/contributing-and-release",
          ],
        },
      ],
    },
  ],
};

export default sidebars;
