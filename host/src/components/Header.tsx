/**
 * Header - Application header component
 *
 * Contains:
 * - Logo/app name
 * - Navigation menu
 * - Cart widget from remote module "cart"
 */

import React, { Suspense, lazy } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import ErrorBoundary from './ErrorBoundary';
import { useCartStore } from '../store/cartStore';

const CartWidget = lazy(() => {
  console.log('[Host Header] Loading CartWidget from remote "cart"...');
  return import('cart/CartWidget');
});

const Header: React.FC = () => {
  const location = useLocation();
  const items = useCartStore((state) => state.items);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path: string): boolean => location.pathname === path;

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          MicroFrontends Demo
        </Link>

        <nav style={styles.nav}>
          <Link
            to="/"
            style={{
              ...styles.navLink,
              ...(isActive('/') ? styles.navLinkActive : {}),
            }}
          >
            Home
          </Link>
          <Link
            to="/products"
            style={{
              ...styles.navLink,
              ...(isActive('/products') ? styles.navLinkActive : {}),
            }}
          >
            Products
          </Link>
          <Link
            to="/cart"
            style={{
              ...styles.navLink,
              ...(isActive('/cart') ? styles.navLinkActive : {}),
            }}
          >
            Cart
          </Link>
        </nav>

        <div style={styles.cartWidget}>
          <ErrorBoundary
            remoteName="cart"
            fallback={
              <Link to="/cart" style={styles.fallbackCart}>
                Cart ({totalItems})
              </Link>
            }
          >
            <Suspense fallback={<span style={styles.loadingCart}>...</span>}>
              <Link to="/cart" style={{ textDecoration: 'none' }}>
                <CartWidget itemCount={totalItems} />
              </Link>
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: {
    backgroundColor: '#2c3e50',
    padding: '0 20px',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '60px',
  },
  logo: {
    color: '#fff',
    fontSize: '20px',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  nav: {
    display: 'flex',
    gap: '24px',
  },
  navLink: {
    color: '#bdc3c7',
    textDecoration: 'none',
    fontSize: '16px',
    transition: 'color 0.2s',
  },
  navLinkActive: {
    color: '#fff',
    borderBottom: '2px solid #3498db',
    paddingBottom: '2px',
  },
  cartWidget: {
    display: 'flex',
    alignItems: 'center',
  },
  fallbackCart: {
    color: '#fff',
    textDecoration: 'none',
    padding: '8px 16px',
    backgroundColor: '#3498db',
    borderRadius: '4px',
  },
  loadingCart: {
    color: '#fff',
    padding: '8px',
  },
};

export default Header;
