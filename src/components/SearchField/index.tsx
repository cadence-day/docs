import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";
import type { MouseEvent, ReactNode } from "react";
import styles from "./styles.module.css";

/**
 * A large way into the header's search dialog. It presses the header button
 * instead of adding a second search bar, because two bars would both answer
 * Ctrl+K. Without JavaScript, or in a new tab, it opens the search page.
 */
export default function SearchField(): ReactNode {
  function open(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const button = document.querySelector<HTMLButtonElement>(".navbar .DocSearch-Button");
    if (!button) return;
    event.preventDefault();
    button.click();
  }
  return (
    <Link to="/search" className={styles.field} onClick={open}>
      <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        {/* Phosphor magnifying-glass */}
        <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
      </svg>
      {translate({ id: "theme.SearchBar.label", message: "Search", description: "The ARIA label and placeholder for search button" })}
    </Link>
  );
}
