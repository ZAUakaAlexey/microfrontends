/**
 * Rspack configuration for CART remote application
 *
 * Cart microfrontend exports Cart and CartWidget
 * components for use in the Host application.
 */

const path = require('path');
const rspack = require('@rspack/core');
const RefreshPlugin = require('@rspack/plugin-react-refresh');

const isDevelopment = process.env.NODE_ENV !== 'production';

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
    port: 3002,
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
    new rspack.HtmlRspackPlugin({
      template: './src/index.html',
      filename: 'index.html',
      title: 'Cart Microfrontend',
    }),

    isDevelopment && new RefreshPlugin(),

    new rspack.container.ModuleFederationPlugin({
      name: 'cart',
      filename: 'remoteEntry.js',

      exposes: {
        './Cart': './src/components/Cart',
        './CartWidget': './src/components/CartWidget',
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: deps.react,
          eager: true,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: deps['react-dom'],
          eager: true,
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
