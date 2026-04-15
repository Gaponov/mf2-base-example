import React from 'react';
import styles from './Widget.module.scss';

export interface WidgetProps {
  onNavigate: () => void;
}

const Widget: React.FC<WidgetProps> = ({ onNavigate }) => (
  <div
    className={styles.container}
    onClick={onNavigate}
    onKeyDown={(e) => e.key === 'Enter' && onNavigate()}
    role="button"
    tabIndex={0}
    aria-label="Open Reports page"
  >
    <div className={styles.meta}>Remote 4</div>
    <div className={styles.title}>Reports</div>
    <div className={styles.hint}>Click to open full page →</div>
  </div>
);

export default Widget;
