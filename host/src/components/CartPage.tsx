/**
 * CartPage - Loads cart from remote microfrontend
 */

import React, { Suspense, lazy } from 'react';
import ErrorBoundary from './ErrorBoundary';
import Loading from './Loading';
import { useCartStore } from '../store/cartStore';

const Cart = lazy(() => {
  console.log('[Host CartPage] Loading Cart from remote "cart"...');
  return import('cart/Cart');
});

const CartPage: React.FC = () => {
  const getAppContext = useCartStore((state) => state.getAppContext);
  const appContext = getAppContext();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Shopping Cart</h1>
        <p style={styles.description}>
          This page loads the Cart component from the <code style={styles.code}>cart</code> remote
        </p>
      </div>

      <ErrorBoundary remoteName="cart">
        <Suspense fallback={<Loading moduleName="Cart" />}>
          <Cart appContext={appContext} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    fontSize: '32px',
    color: '#2c3e50',
    marginBottom: '8px',
  },
  description: {
    fontSize: '14px',
    color: '#7f8c8d',
  },
  code: {
    backgroundColor: '#ecf0f1',
    padding: '2px 8px',
    borderRadius: '4px',
    color: '#e74c3c',
    fontWeight: 'bold',
  },
};

export default CartPage;
