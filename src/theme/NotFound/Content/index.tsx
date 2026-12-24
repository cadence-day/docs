import Translate from "@docusaurus/Translate";
import Heading from "@theme/Heading";
import type { Props } from "@theme/NotFound/Content";
import type { ReactNode } from "react";
import SearchField from "../../../components/SearchField";
import SectionIndex from "../../../components/SectionIndex";
import styles from "./styles.module.css";

/**
 * The theme's 404 ends in a dead end. This keeps its title and first sentence
 * (and their translations) and follows them with search and the list of pages.
 */
export default function NotFoundContent({ className }: Props): ReactNode {
  return (
    <main className={`${styles.page} ${className ?? ""}`}>
      <Heading as="h1" className={styles.title}>
        <Translate id="theme.NotFound.title" description="The title of the 404 page">
          Page Not Found
        </Translate>
      </Heading>
      <p className={styles.text}>
        <Translate id="theme.NotFound.p1" description="The first paragraph of the 404 page">
          We could not find what you were looking for.
        </Translate>
      </p>
      <SearchField />
      <div className={styles.index}>
        <SectionIndex />
      </div>
    </main>
  );
}
