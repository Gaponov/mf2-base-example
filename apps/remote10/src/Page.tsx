import React from 'react';
import styles from './Page.module.scss';

const Page: React.FC = () => (
  <div className={styles.wrapper}>
    <header className={styles.hero}>
      <p className={styles.heroMeta}>Remote 10</p>
      <h1 className={styles.heroTitle}>Integrations</h1>
    </header>

    <section className={styles.card}>
      <h2>About this module</h2>
      <p>
        This is the standalone page for the <strong>Integrations</strong> remote
        (Remote&nbsp;10). It is served from{' '}
        <code>http://localhost:3010</code> and loaded dynamically by the host
        application via Module Federation&nbsp;2.0.
      </p>
      <ul>
        <li>Independent deployment — update without rebuilding the host</li>
        <li>Shared React singleton — no duplicate React bundle</li>
        <li>Lazy-loaded — fetched only when navigated to</li>
      </ul>
    </section>
  </div>
);

export default Page;
