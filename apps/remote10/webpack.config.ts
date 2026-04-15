import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { merge } from 'webpack-merge';
import { ModuleFederationPlugin } from '@module-federation/enhanced/webpack';
import { createBaseConfig } from '../../webpack.base.config';

const projectRoot   = __dirname;
const workspaceRoot = path.join(__dirname, '..', '..');
const PORT = 3010;

const config = merge(
  createBaseConfig({
    projectRoot,
    workspaceRoot,
    port: PORT,
    publicPath: `http://localhost:${PORT}/`,
  }),
  {
    plugins: [
      new ModuleFederationPlugin({
        name: 'remote10',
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
