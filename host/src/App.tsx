/**
 * App - Main component of Host application
 *
 * Combines:
 * - Zustand store for shared state
 * - TanStack Router with file-based routing
 */

import React from 'react';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

console.log('[Host App] Host application initialized');

const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;
