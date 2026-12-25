import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import { Analytics } from "@vercel/analytics/react";
import type { ReactNode } from "react";
import Mark from "../components/Mark";
import SearchField from "../components/SearchField";
import SectionIndex from "../components/SectionIndex";
import styles from "./index.module.css";

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <Analytics />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.lead}>
            <Heading as="h1" className={styles.title}>
              {siteConfig.title}
            </Heading>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <div className={styles.actions}>
              <SearchField />
              <Link to="/docs/intro" className={styles.start}>
                <Translate id="home.start" description="Link to the welcome page">
                  Getting Started
                </Translate>
              </Link>
              <Link href="https://app.cadence.day" target="_self" className={styles.start}>
                <Translate id="home.open" description="Link to the web app">
                  Open Cadence
                </Translate>
              </Link>
            </div>
          </div>
          <div className={styles.mark}>
            <Mark height={168} />
          </div>
        </header>
        <SectionIndex />
      </main>
    </Layout>
  );
}
