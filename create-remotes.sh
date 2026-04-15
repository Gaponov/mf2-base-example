#!/usr/bin/env bash
# Generates apps/remote1 through apps/remote10 for the Nx monorepo
set -e

COLORS=("#e74c3c" "#3498db" "#2ecc71" "#f39c12" "#9b59b6" "#1abc9c" "#e67e22" "#34495e" "#e91e63" "#00bcd4")
TEXT_COLORS=("#fff"    "#fff"    "#fff"    "#fff"    "#fff"    "#fff"    "#fff"    "#e0e0e0" "#fff"    "#fff")
NAMES=("Analytics" "Users" "Inventory" "Reports" "Settings" "Notifications" "Billing" "Monitoring" "Support" "Integrations")

BASE="$(cd "$(dirname "$0")" && pwd)"
APPS="$BASE/apps"

for i in $(seq 1 10); do
  NAME="remote${i}"
  PORT=$((3000 + i))
  COLOR="${COLORS[$((i-1))]}"
  TEXT="${TEXT_COLORS[$((i-1))]}"
  LABEL="${NAMES[$((i-1))]}"
  DIR="$APPS/$NAME"

  echo "  → $NAME  port=$PORT  color=$COLOR  label=$LABEL"
  mkdir -p "$DIR/src" "$DIR/public"

  # ── project.json ────────────────────────────────────────────────────────────
  cat > "$DIR/project.json" <<EOF
{
  "name": "${NAME}",
  "\$schema": "../../node_modules/nx/schemas/project-schema.json",
  "projectType": "application",
  "sourceRoot": "apps/${NAME}/src",
  "tags": ["type:app", "scope:remote"],
  "targets": {
    "build": {
      "executor": "nx:run-commands",
      "options": {
        "command": "webpack --config apps/${NAME}/webpack.config.ts",
        "cwd": "{workspaceRoot}"
      },
      "configurations": {
        "production": {
          "command": "NODE_ENV=production webpack --config apps/${NAME}/webpack.config.ts"
        }
      }
    },
    "serve": {
      "executor": "nx:run-commands",
      "options": {
        "command": "webpack serve --config apps/${NAME}/webpack.config.ts",
        "cwd": "{workspaceRoot}"
      }
    }
  }
}
EOF

  # ── tsconfig.json ────────────────────────────────────────────────────────────
  cat > "$DIR/tsconfig.json" <<'EOF'
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "typeRoots": ["../../types", "../../node_modules/@types"]
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
EOF

  # ── webpack.config.ts ────────────────────────────────────────────────────────
  cat > "$DIR/webpack.config.ts" <<EOF
import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { merge } from 'webpack-merge';
import { ModuleFederationPlugin } from '@module-federation/enhanced/webpack';
import { createBaseConfig } from '../../webpack.base.config';

const projectRoot   = __dirname;
const workspaceRoot = path.join(__dirname, '..', '..');
const PORT = ${PORT};

const config = merge(
  createBaseConfig({
    projectRoot,
    workspaceRoot,
    port: PORT,
    publicPath: \`http://localhost:\${PORT}/\`,
  }),
  {
    plugins: [
      new ModuleFederationPlugin({
        name: '${NAME}',
        filename: 'remoteEntry.js',
        // Generate mf-manifest.json alongside remoteEntry.js
        manifest: {
          fileName: 'mf-manifest.json',
        },
        exposes: {
          './Widget': './src/Widget',
          './Page':   './src/Page',
        },
        shared: {
          react:              { singleton: true, requiredVersion: '^18.3.1' },
          'react-dom':        { singleton: true, requiredVersion: '^18.3.1' },
          'react-router-dom': { singleton: true, requiredVersion: '^6.26.2' },
        },
      }),
      new HtmlWebpackPlugin({
        template: path.join(projectRoot, 'public/index.html'),
      }),
    ],
  },
);

export default config;
EOF

  # ── public/index.html ────────────────────────────────────────────────────────
  cat > "$DIR/public/index.html" <<EOF
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Remote ${i} — ${LABEL}</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
EOF

  # ── src/index.ts ─────────────────────────────────────────────────────────────
  echo "import('./bootstrap');" > "$DIR/src/index.ts"

  # ── src/bootstrap.tsx ────────────────────────────────────────────────────────
  cat > "$DIR/src/bootstrap.tsx" <<'EOF'
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
if (!container) throw new Error('#root element not found');
createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
EOF

  # ── src/App.tsx ──────────────────────────────────────────────────────────────
  cat > "$DIR/src/App.tsx" <<'EOF'
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Page from './Page';

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="*" element={<Page />} />
    </Routes>
  </BrowserRouter>
);

export default App;
EOF

  # ── src/Widget.tsx ───────────────────────────────────────────────────────────
  cat > "$DIR/src/Widget.tsx" <<EOF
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
    aria-label="Open ${LABEL} page"
  >
    <div className={styles.meta}>Remote ${i}</div>
    <div className={styles.title}>${LABEL}</div>
    <div className={styles.hint}>Click to open full page →</div>
  </div>
);

export default Widget;
EOF

  # ── src/Widget.module.scss ───────────────────────────────────────────────────
  cat > "$DIR/src/Widget.module.scss" <<EOF
\$accent: ${COLOR};
\$text:   ${TEXT};

.container {
  background: \$accent;
  border-radius: 12px;
  padding: 32px;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
  outline: none;

  &:hover,
  &:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  }

  &:active {
    transform: translateY(-1px);
  }
}

.meta {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.8;
  color: \$text;
  margin-bottom: 8px;
}

.title {
  font-size: 26px;
  font-weight: 700;
  color: \$text;
  flex: 1;
}

.hint {
  font-size: 14px;
  opacity: 0.85;
  color: \$text;
  margin-top: 16px;
}
EOF

  # ── src/Page.tsx ─────────────────────────────────────────────────────────────
  cat > "$DIR/src/Page.tsx" <<EOF
import React from 'react';
import styles from './Page.module.scss';

const Page: React.FC = () => (
  <div className={styles.wrapper}>
    <header className={styles.hero}>
      <p className={styles.heroMeta}>Remote ${i}</p>
      <h1 className={styles.heroTitle}>${LABEL}</h1>
    </header>

    <section className={styles.card}>
      <h2>About this module</h2>
      <p>
        This is the standalone page for the <strong>${LABEL}</strong> remote
        (Remote&nbsp;${i}). It is served from{' '}
        <code>http://localhost:${PORT}</code> and loaded dynamically by the host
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
EOF

  # ── src/Page.module.scss ─────────────────────────────────────────────────────
  cat > "$DIR/src/Page.module.scss" <<EOF
\$accent: ${COLOR};
\$text:   ${TEXT};

.wrapper {
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
}

.hero {
  background: \$accent;
  border-radius: 16px;
  padding: 40px;
  margin-bottom: 32px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
}

.heroMeta {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.8;
  color: \$text;
  margin-bottom: 8px;
}

.heroTitle {
  font-size: 36px;
  font-weight: 700;
  color: \$text;
  margin: 0;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  h2 {
    margin-bottom: 16px;
    color: #1a1a2e;
    font-size: 20px;
  }

  p {
    color: #555;
    line-height: 1.7;
    margin-bottom: 20px;
  }

  code {
    background: #f0f2f5;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.9em;
  }

  ul {
    padding-left: 20px;
    color: #555;
    line-height: 2;
  }
}
EOF

done

echo ""
echo "Done. Generated apps/remote1 … apps/remote10."
