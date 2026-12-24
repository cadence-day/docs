import Link from "@docusaurus/Link";
import { usePluginData } from "@docusaurus/useGlobalData";
import type { ReactNode } from "react";
import type { Section } from "../../plugins/sections";
import styles from "./styles.module.css";

/** Every page of the docs, by section. */
export default function SectionIndex(): ReactNode {
  const { sections } = usePluginData("cadence-sections") as { sections: Section[] };
  return (
    <div className={styles.grid}>
      {sections.map((section) => (
        <section key={section.label} className={styles.card}>
          <h2 className={styles.title}>{section.label}</h2>
          <ul className={styles.list}>
            {section.items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
