/**
 * CartWidget - Compact cart button for header
 *
 * Shows cart icon with item count badge.
 * Exported via Module Federation.
 */

import React from 'react';
import { CartWidgetProps } from '../types';

const CartWidget: React.FC<CartWidgetProps> = ({ itemCount = 0 }) => {
  const displayCount = itemCount > 99 ? '99+' : itemCount;

  return (
    <div style={styles.container}>
      <span style={styles.icon}>&#128722;</span>
      {itemCount > 0 && (
        <span style={styles.badge}>{displayCount}</span>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px 12px',
    border: '1px solid rgba(255,255,255,0.3)',
    borderRadius: '4px',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  icon: {
    fontSize: '20px',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#e74c3c',
    color: '#fff',
    fontSize: '11px',
    fontWeight: 'bold',
    padding: '2px 6px',
    borderRadius: '10px',
    minWidth: '20px',
    textAlign: 'center',
  },
};

export default CartWidget;
