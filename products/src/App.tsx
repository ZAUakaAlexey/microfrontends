/**
 * App component for standalone mode
 *
 * Used when Products runs independently from Host.
 */

import React, { useState } from 'react';
import ProductList from './components/ProductList';
import { Product } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const handleAddToCart = (product: Product): void => {
    console.log('[Products Standalone] Adding to cart:', product.name);
    setCartItems([...cartItems, product]);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Products Microfrontend</h1>
        <span style={styles.badge}>Standalone Mode</span>
      </header>

      <main style={styles.main}>
        <ProductList onAddToCart={handleAddToCart} />
      </main>

      <aside style={styles.sidebar}>
        <h3 style={styles.sidebarTitle}>Local Cart ({cartItems.length})</h3>
        {cartItems.length === 0 ? (
          <p style={styles.emptyCart}>No items added</p>
        ) : (
          <ul style={styles.cartList}>
            {cartItems.map((item, index) => (
              <li key={`${item.id}-${index}`} style={styles.cartItem}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
        )}
        <p style={styles.total}>
          Total: ${cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
        </p>
      </aside>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '1px solid #ecf0f1',
  },
  title: {
    fontSize: '28px',
    color: '#2ecc71',
    margin: 0,
  },
  badge: {
    backgroundColor: '#2ecc71',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  main: {
    marginBottom: '32px',
  },
  sidebar: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sidebarTitle: {
    fontSize: '18px',
    color: '#2c3e50',
    marginBottom: '16px',
  },
  emptyCart: {
    color: '#7f8c8d',
    fontSize: '14px',
  },
  cartList: {
    listStyleType: 'none',
    padding: 0,
    margin: '0 0 16px 0',
  },
  cartItem: {
    padding: '8px 0',
    borderBottom: '1px solid #ecf0f1',
    fontSize: '14px',
    color: '#2c3e50',
  },
  total: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#27ae60',
  },
};

export default App;
