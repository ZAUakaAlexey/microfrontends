/**
 * ProductsPage - Loads products from remote microfrontend
 */

import React, { Suspense, lazy } from 'react';
import ErrorBoundary from './ErrorBoundary';
import Loading from './Loading';
import { useCartStore } from '../store/cartStore';
import { Product } from '../types';

const ProductList = lazy(() => {
  console.log('[Host ProductsPage] Loading ProductList from remote "products"...');
  return import('products/ProductList');
});

const ProductsPage: React.FC = () => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (product: Product): void => {
    console.log('[Host ProductsPage] Adding to cart:', product.name);
    addToCart(product);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Products</h1>
        <p style={styles.description}>
          This page loads the ProductList component from the <code style={styles.code}>products</code> remote
        </p>
      </div>

      <ErrorBoundary remoteName="products">
        <Suspense fallback={<Loading moduleName="ProductList" />}>
          <ProductList onAddToCart={handleAddToCart} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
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
    color: '#2ecc71',
    fontWeight: 'bold',
  },
};

export default ProductsPage;
