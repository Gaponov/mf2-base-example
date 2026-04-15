import React, { Suspense } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import WidgetGrid from './components/WidgetGrid';
import RemotePage from './components/RemotePage';
import styles from './App.module.scss';

const App: React.FC = () => (
  <BrowserRouter>
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        MF2 Dashboard
      </Link>
    </header>
    <main className={styles.main}>
      <Suspense fallback={<div className={styles.loading}>Loading…</div>}>
        <Routes>
          <Route path="/" element={<WidgetGrid />} />
          <Route path="/remote/:id" element={<RemotePage />} />
        </Routes>
      </Suspense>
    </main>
  </BrowserRouter>
);

export default App;
