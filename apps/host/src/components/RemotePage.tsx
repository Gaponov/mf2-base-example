import React, { Suspense, lazy, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './RemotePage.module.scss';

type PageLoader = () => Promise<{ default: React.ComponentType }>;

const PAGE_LOADERS: Record<number, PageLoader> = {
  1:  () => import('remote1/Page'),
  2:  () => import('remote2/Page'),
  3:  () => import('remote3/Page'),
  4:  () => import('remote4/Page'),
  5:  () => import('remote5/Page'),
  6:  () => import('remote6/Page'),
  7:  () => import('remote7/Page'),
  8:  () => import('remote8/Page'),
  9:  () => import('remote9/Page'),
  10: () => import('remote10/Page'),
};

// ── Error Boundary ───────────────────────────────────────────────────────────

class PageErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.error}>
          <h2>Remote page is not available</h2>
          <p>Make sure the remote service is running.</p>
          <Link to="/" className={styles.backLink}>← Back to Dashboard</Link>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── RemotePage ───────────────────────────────────────────────────────────────

const RemotePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const remoteId = Number(id);

  const PageComponent = useMemo(() => {
    const loader = PAGE_LOADERS[remoteId];
    return loader ? lazy(loader) : null;
  }, [remoteId]);

  if (!PageComponent) {
    return (
      <div className={styles.notFound}>
        <h2>Remote {id} not found</h2>
        <Link to="/" className={styles.backLink}>← Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div>
      <nav className={styles.breadcrumb}>
        <Link to="/" className={styles.backLink}>← Back to Dashboard</Link>
      </nav>
      <PageErrorBoundary>
        <Suspense fallback={<div className={styles.loading}>Loading remote page…</div>}>
          <PageComponent />
        </Suspense>
      </PageErrorBoundary>
    </div>
  );
};

export default RemotePage;
