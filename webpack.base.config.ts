import path from 'path';
import { Configuration as WebpackConfiguration, RuleSetRule } from 'webpack';
import type { Configuration as DevServerConfiguration } from 'webpack-dev-server';

// Extend webpack Configuration with devServer (webpack-dev-server type)
interface Configuration extends WebpackConfiguration {
  devServer?: DevServerConfiguration;
}

export interface BaseConfigOptions {
  /** Absolute path to the app root (typically __dirname from app's webpack.config.ts) */
  projectRoot: string;
  /** Absolute path to the monorepo root — output lands in <workspaceRoot>/dist/<relative-app-path> */
  workspaceRoot: string;
  /** Dev-server port */
  port: number;
  /** Webpack output publicPath, e.g. 'http://localhost:3001/' */
  publicPath: string;
}

/** TS loader rule — shared across all apps */
function tsRule(projectRoot: string): RuleSetRule {
  return {
    test: /\.tsx?$/,
    use: {
      loader: 'ts-loader',
      options: {
        configFile: path.join(projectRoot, 'tsconfig.json'),
        // Skip type-checking during build for speed; rely on IDE / CI tsc check
        transpileOnly: true,
      },
    },
    exclude: /node_modules/,
  };
}

/** CSS Modules rule for *.module.scss */
function scssModuleRule(): RuleSetRule {
  return {
    test: /\.module\.scss$/,
    use: [
      'style-loader',
      {
        loader: 'css-loader',
        options: {
          modules: {
            localIdentName: '[name]__[local]--[hash:base64:5]',
            // css-loader v7 defaults namedExport to true when esModule=true.
            // Named exports break style-loader: it reads `.locals` off the CSS
            // array to build the default export, but named-export mode doesn't
            // populate `.locals` — returning undefined instead.
            namedExport: false,
          },
          importLoaders: 1,
        },
      },
      'sass-loader',
    ],
  };
}

/** Plain global SCSS rule (non-module files) */
function scssGlobalRule(): RuleSetRule {
  return {
    test: /\.scss$/,
    exclude: /\.module\.scss$/,
    use: ['style-loader', 'css-loader', 'sass-loader'],
  };
}

export function createBaseConfig(options: BaseConfigOptions): Configuration {
  const { projectRoot, workspaceRoot, port, publicPath } = options;

  const relPath = path.relative(workspaceRoot, projectRoot);
  const outPath = path.join(workspaceRoot, 'dist', relPath);

  return {
    mode: (process.env['NODE_ENV'] as Configuration['mode']) ?? 'development',
    context: projectRoot,
    entry: path.join(projectRoot, 'src/index.ts'),
    output: {
      path: outPath,
      publicPath,
      clean: true,
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
    },
    module: {
      rules: [
        tsRule(projectRoot),
        scssModuleRule(),
        scssGlobalRule(),
      ],
    },
    devServer: {
      port,
      historyApiFallback: true,
      static: {
        directory: outPath,
      },
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
      },
    },
    devtool: 'source-map',
  };
}
