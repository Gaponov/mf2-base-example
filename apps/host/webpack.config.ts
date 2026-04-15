import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { merge } from 'webpack-merge';
import { ModuleFederationPlugin } from '@module-federation/enhanced/webpack';
import { createBaseConfig } from '../../webpack.base.config';

const projectRoot   = __dirname;
const workspaceRoot = path.join(__dirname, '..', '..');
const PORT = 3000;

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
        name: 'host',
        remotes: {
          remote1:  `remote1@http://localhost:3001/mf-manifest.json`,
          remote2:  `remote2@http://localhost:3002/mf-manifest.json`,
          remote3:  `remote3@http://localhost:3003/mf-manifest.json`,
          remote4:  `remote4@http://localhost:3004/mf-manifest.json`,
          remote5:  `remote5@http://localhost:3005/mf-manifest.json`,
          remote6:  `remote6@http://localhost:3006/mf-manifest.json`,
          remote7:  `remote7@http://localhost:3007/mf-manifest.json`,
          remote8:  `remote8@http://localhost:3008/mf-manifest.json`,
          remote9:  `remote9@http://localhost:3009/mf-manifest.json`,
          remote10: `remote10@http://localhost:3010/mf-manifest.json`,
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
