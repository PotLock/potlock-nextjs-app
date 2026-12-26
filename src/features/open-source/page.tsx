import Head from "next/head";

import styles from "../pot-maintenance/maintenance.module.css";

export const OpenSourcePage = () => (
  <main className={styles.page} style={{ paddingTop: 48 }}>
    <Head>
      <title>POTLOCK | Build your own funding stack</title>
      <meta
        name="description"
        content="Explore and fork POTLOCK's open-source frontend and smart contracts to build your own funding tools."
      />
    </Head>
    <section className={styles.notice} aria-labelledby="open-source-title">
      <span className={styles.status}>POTLOCK · Open Funding Stack</span>
      <h1 id="open-source-title">Build your own funding stack.</h1>
      <p>
        POTLOCK is open-source software for public goods funding. Explore the code, fork the
        frontend and smart contracts, and build on the stack.
      </p>
      <p style={{ marginTop: 20 }}>
        The hosted app no longer supports fundraising, donations, campaign or round management, or
        wallet connections.
      </p>
      <div className={styles.actions}>
        <a className={styles.button} href="https://github.com/PotLock/potlock-nextjs-app">
          Fork the frontend on GitHub
        </a>
        <a
          className={`${styles.button} ${styles.secondary}`}
          href="https://github.com/PotLock/core"
        >
          Explore smart contracts
        </a>
      </div>
    </section>
    <section className={styles.section} aria-labelledby="build-title">
      <h2 id="build-title">Start with the source</h2>
      <p>
        The repositories include the frontend, funding primitives, and setup instructions.
        Independent deployments require their own infrastructure and configuration.
      </p>
      <ul className={styles.sources}>
        <li>
          <a href="https://docs.potlock.org">Read the documentation</a>
          <p>Learn about the stack and its funding mechanisms.</p>
        </li>
        <li>
          <a href="https://potlock.org">Explore POTLOCK</a>
          <p>Browse past work, resources, and public goods conversations.</p>
        </li>
      </ul>
    </section>
  </main>
);
