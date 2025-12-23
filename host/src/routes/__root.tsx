/**
 * Root Layout - Main layout wrapper for all routes
 */

import React from 'react';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import Header from '../components/Header';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div style={styles.app}>
      <Header />
      <main style={styles.main}>
        <Outlet />
      </main>
      <footer style={styles.footer}>
        <p>Microfrontends Demo - Rspack + Module Federation + TypeScript</p>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f5f6fa',
  },
  main: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#2c3e50',
    color: '#95a5a6',
    textAlign: 'center',
    padding: '16px',
    fontSize: '14px',
  },
};
