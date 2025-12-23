/**
 * Entry point for Host application
 *
 * Uses dynamic import for bootstrap to ensure Module Federation
 * shared dependencies are properly loaded.
 */

import('./bootstrap').catch((error) => {
  console.error('[Host] Failed to bootstrap application:', error);
});
