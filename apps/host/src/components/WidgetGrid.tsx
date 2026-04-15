import React, { Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './WidgetGrid.module.scss';

const Remote1Widget  = lazy(() => import('remote1/Widget'));
const Remote2Widget  = lazy(() => import('remote2/Widget'));
const Remote3Widget  = lazy(() => import('remote3/Widget'));
const Remote4Widget  = lazy(() => import('remote4/Widget'));
const Remote5Widget  = lazy(() => import('remote5/Widget'));
const Remote6Widget  = lazy(() => import('remote6/Widget'));
const Remote7Widget  = lazy(() => import('remote7/Widget'));
const Remote8Widget  = lazy(() => import('remote8/Widget'));
const Remote9Widget  = lazy(() => import('remote9/Widget'));
const Remote10Widget = lazy(() => import('remote10/Widget'));

interface WidgetEntry {
  id: number;
  Component: React.LazyExoticComponent<React.ComponentType<WidgetProps>>;
}

const WIDGETS: WidgetEntry[] = [
  { id: 1,  Component: Remote1Widget  },
  { id: 2,  Component: Remote2Widget  },
  { id: 3,  Component: Remote3Widget  },
  { id: 4,  Component: Remote4Widget  },
  { id: 5,  Component: Remote5Widget  },
  { id: 6,  Component: Remote6Widget  },
  { id: 7,  Component: Remote7Widget  },
  { id: 8,  Component: Remote8Widget  },
  { id: 9,  Component: Remote9Widget  },
  { id: 10, Component: Remote10Widget },
];

// ── Error Boundary ──────────────────────────────────────────────────────────

interface ErrorBoundaryState { hasError: boolean }

class WidgetErrorBoundary extends React.Component<
  { id: number; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.errorSlot}>
          Remote {this.props.id} unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Widget ────────────────────────────────────────────────────────────────────

const Widget = ({ id, Component }: WidgetEntry) => {
    const navigate = useNavigate();

    return (
        <WidgetErrorBoundary key={id} id={id}>
            <Suspense
                fallback={
                    <div className={styles.loadingSlot}>
                        Loading Remote {id}
                    </div>
                }
            >
                <Component onNavigate={() => navigate(`/remote/${id}`)} />
            </Suspense>
        </WidgetErrorBoundary>
    );
}

// ── WidgetGrid ───────────────────────────────────────────────────────────────

const WidgetGrid: React.FC = () => {
  return (
    <section>
      <h1 className={styles.heading}>Dashboard</h1>
      <div className={styles.grid}>
        {WIDGETS.map((widget) => <Widget key={widget.id} {...widget} />)}
      </div>
    </section>
  );
};

export default WidgetGrid;
