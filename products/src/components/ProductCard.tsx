/**
 * ProductCard - Individual product card component
 *
 * Displays product info and Add to Cart button.
 * Exported via Module Federation.
 */

import React from 'react';
import { ProductCardProps } from '../types';

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const handleClick = (): void => {
    console.log('[Products ProductCard] Add to cart clicked:', product.name);
    onAddToCart?.(product);
  };

  return (
    <div style={styles.card}>
      <div style={styles.imagePlaceholder}>
        <span style={styles.imageIcon}>P</span>
      </div>

      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.description}>{product.description}</p>

        <div style={styles.footer}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <button onClick={handleClick} style={styles.button}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  imagePlaceholder: {
    height: '160px',
    backgroundColor: '#3498db',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageIcon: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: 'rgba(255,255,255,0.5)',
  },
  content: {
    padding: '16px',
  },
  name: {
    fontSize: '18px',
    fontWeight: 600,
    color: '#2c3e50',
    marginBottom: '8px',
  },
  description: {
    fontSize: '14px',
    color: '#7f8c8d',
    lineHeight: 1.5,
    marginBottom: '16px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#27ae60',
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default ProductCard;
