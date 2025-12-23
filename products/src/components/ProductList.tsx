/**
 * ProductList - Product list component
 *
 * Displays a grid of product cards.
 * Exported via Module Federation for use in Host.
 */

import React, { useState, useEffect } from 'react';
import { Product, ProductListProps } from '../types';
import ProductCard from './ProductCard';

console.log('[Products] ProductList component loaded');

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 99.99,
    description: 'High-quality wireless headphones with noise cancellation.',
  },
  {
    id: '2',
    name: 'Mechanical Keyboard',
    price: 149.99,
    description: 'RGB mechanical keyboard with Cherry MX switches.',
  },
  {
    id: '3',
    name: 'Gaming Mouse',
    price: 59.99,
    description: 'Ergonomic gaming mouse with 16000 DPI sensor.',
  },
  {
    id: '4',
    name: 'USB-C Hub',
    price: 49.99,
    description: 'Multi-port USB-C hub with HDMI and Ethernet.',
  },
  {
    id: '5',
    name: 'Webcam HD',
    price: 79.99,
    description: '1080p HD webcam with built-in microphone.',
  },
  {
    id: '6',
    name: 'Monitor Stand',
    price: 39.99,
    description: 'Adjustable monitor stand with cable management.',
  },
];

const ProductList: React.FC<ProductListProps> = ({ onAddToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    console.log('[Products ProductList] Loading products...');

    const loadProducts = (): void => {
      setTimeout(() => {
        setProducts(mockProducts);
        setIsLoading(false);
        console.log('[Products ProductList] Products loaded:', mockProducts.length);
      }, 500);
    };

    loadProducts();
  }, []);

  if (isLoading) {
    return (
      <div style={styles.grid}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} style={styles.skeleton}>
            <div style={styles.skeletonImage}></div>
            <div style={styles.skeletonContent}>
              <div style={styles.skeletonTitle}></div>
              <div style={styles.skeletonText}></div>
              <div style={styles.skeletonPrice}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.badge}>Remote: products (port 3001)</span>
        <p style={styles.count}>Showing {products.length} products</p>
      </div>

      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
  },
  header: {
    marginBottom: '24px',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#2ecc71',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '8px',
  },
  count: {
    color: '#7f8c8d',
    fontSize: '14px',
    margin: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
  },
  skeleton: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  skeletonImage: {
    height: '160px',
    backgroundColor: '#ecf0f1',
  },
  skeletonContent: {
    padding: '16px',
  },
  skeletonTitle: {
    height: '20px',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px',
    marginBottom: '12px',
  },
  skeletonText: {
    height: '40px',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px',
    marginBottom: '16px',
  },
  skeletonPrice: {
    height: '24px',
    width: '80px',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px',
  },
};

export default ProductList;
