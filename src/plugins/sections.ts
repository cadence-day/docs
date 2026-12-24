import type { LoadContext, Plugin } from "@docusaurus/types";

export type Section = { label: string; items: { label: string; to: string }[] };

/**
 * Hands the sidebars to pages outside the docs (the home page and the 404), so
 * they list the real pages under their real names. Nothing to keep up to date:
 * it follows sidebars.ts, the page titles, and their translations.
 */
export default function sectionsPlugin(_context: LoadContext): Plugin {
  return {
    name: "cadence-sections",
    allContentLoaded({ allContent, actions }) {
      const docs = allContent["docusaurus-plugin-content-docs"]?.default as any;
      const version = docs.loadedVersions.find((v: any) => v.isLast);
      const byId = new Map<string, any>(version.docs.map((d: any) => [d.id, d]));

      const flatten = (items: any[]): Section["items"] =>
        items.flatMap((item) => {
          if (item.type === "category") return flatten(item.items);
          const doc = byId.get(item.id);
          if (!doc) return [];
          return [
            {
              label: item.label ?? doc.frontMatter.sidebar_label ?? doc.title,
              to: doc.permalink,
            },
          ];
        });

      const sections: Section[] = Object.values(version.sidebars).flatMap(
        (sidebar: any) =>
          sidebar
            .filter((item: any) => item.type === "category")
            .map((c: any) => ({ label: c.label, items: flatten(c.items) }))
      );
      actions.setGlobalData({ sections });
    },
  };
}
