/**
 * Rspack configuration for HOST application
 *
 * Host is the main shell application that loads and
 * combines remote microfrontends (products and cart).
 */

const path = require('path');
const rspack = require('@rspack/core');
const RefreshPlugin = require('@rspack/plugin-react-refresh');
const { TanStackRouterRspack } = require('@tanstack/router-plugin/rspack');

const isDevelopment = process.env.NODE_ENV !== 'production';

// Dependencies for shared configuration
const deps = require('./package.json').dependencies;

/**
 * @type {import('@rspack/cli').Configuration}
 */
module.exports = {
  entry: './src/index.ts',

  mode: isDevelopment ? 'development' : 'production',

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: isDevelopment ? '[name].js' : '[name].[contenthash:8].js',
    publicPath: 'auto',
    clean: true,
  },

  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
    },
  },

  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@context': path.resolve(__dirname, 'src/context'),
      '@types': path.resolve(__dirname, 'src/types'),
    },
  },

  module: {
    rules: [
      {
        test: /\.(tsx?|jsx?)$/,
        exclude: /node_modules/,
        use: {
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
                tsx: true,
              },
              transform: {
                react: {
                  runtime: 'automatic',
                  development: isDevelopment,
                  refresh: isDevelopment,
                },
              },
              target: 'es2020',
            },
          },
        },
      },
      {
        test: /\.css$/,
        type: 'css',
      },
    ],
  },

  plugins: [
    TanStackRouterRspack({
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      autoCodeSplitting: true,
    }),

    new rspack.HtmlRspackPlugin({
      template: './src/index.html',
      filename: 'index.html',
      title: 'Microfrontends Demo - Rspack',
    }),

    isDevelopment && new RefreshPlugin(),

    new rspack.container.ModuleFederationPlugin({
      name: 'host',

      remotes: {
        products: 'products@http://localhost:3001/remoteEntry.js',
        cart: 'cart@http://localhost:3002/remoteEntry.js',
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: deps.react,
          eager: false,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: deps['react-dom'],
          eager: false,
        },
        '@tanstack/react-router': {
          singleton: true,
          requiredVersion: deps['@tanstack/react-router'],
          eager: false,
        },
      },
    }),
  ].filter(Boolean),

  optimization: {
    minimize: !isDevelopment,
  },

  devtool: isDevelopment ? 'eval-cheap-module-source-map' : 'source-map',

  stats: {
    preset: 'normal',
    colors: true,
  },
};
