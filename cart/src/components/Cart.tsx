/**
 * Cart - Full cart component
 *
 * Displays cart items with ability to:
 * - Change quantity
 * - Remove items
 * - Clear cart
 * - See total
 *
 * Receives data from Host shared state via props.
 * Exported via Module Federation.
 */

import React from 'react';
import { CartProps, CartItem } from '../types';

console.log('[Cart] Cart component loaded');

interface CartItemRowProps {
  item: CartItem;
  onRemove: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onRemove,
  onUpdateQuantity,
}) => {
  const { product, quantity } = item;

  return (
    <div style={styles.itemRow}>
      <div style={styles.itemInfo}>
        <h4 style={styles.itemName}>{product.name}</h4>
        <p style={styles.itemPrice}>${product.price.toFixed(2)} each</p>
      </div>

      <div style={styles.quantityControl}>
        <button
          style={styles.quantityButton}
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span style={styles.quantityValue}>{quantity}</span>
        <button
          style={styles.quantityButton}
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <div style={styles.itemTotal}>
        ${(product.price * quantity).toFixed(2)}
      </div>

      <button
        style={styles.removeButton}
        onClick={() => onRemove(product.id)}
        aria-label={`Remove ${product.name} from cart`}
      >
        &#10005;
      </button>
    </div>
  );
};

const Cart: React.FC<CartProps> = ({ appContext }) => {
  console.log('[Cart] Rendering Cart component, context:', appContext ? 'provided' : 'not provided');

  if (!appContext) {
    return (
      <div style={styles.container}>
        <div style={styles.noContext}>
          <h3>Context Not Available</h3>
          <p>
            The Cart component requires appContext to be passed from the Host application.
          </p>
          <p>
            In standalone mode, use the App component which provides its own state.
          </p>
        </div>
      </div>
    );
  }

  const { cart, removeFromCart, updateQuantity, clearCart } = appContext;
  const { items, total } = cart;

  if (items.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.badge}>Remote: cart (port 3002)</div>
        <div style={styles.emptyCart}>
          <span style={styles.emptyIcon}>&#128722;</span>
          <h3 style={styles.emptyTitle}>Your cart is empty</h3>
          <p style={styles.emptyText}>
            Add some products to your cart to see them here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.badge}>Remote: cart (port 3002)</div>

      <div style={styles.header}>
        <h2 style={styles.title}>Shopping Cart</h2>
        <button style={styles.clearButton} onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div style={styles.itemsList}>
        {items.map((item) => (
          <CartItemRow
            key={item.product.id}
            item={item}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        ))}
      </div>

      <div style={styles.summary}>
        <div style={styles.summaryRow}>
          <span>Items:</span>
          <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div style={styles.summaryTotal}>
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button style={styles.checkoutButton}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid #ecf0f1',
  },
  title: {
    margin: 0,
    fontSize: '24px',
    color: '#2c3e50',
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    border: '1px solid #e74c3c',
    borderRadius: '4px',
    color: '#e74c3c',
    cursor: 'pointer',
    fontSize: '14px',
  },
  itemsList: {
    marginBottom: '24px',
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid #ecf0f1',
    gap: '16px',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    margin: '0 0 4px 0',
    fontSize: '16px',
    color: '#2c3e50',
  },
  itemPrice: {
    margin: 0,
    fontSize: '14px',
    color: '#7f8c8d',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  quantityButton: {
    width: '32px',
    height: '32px',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityValue: {
    width: '32px',
    textAlign: 'center',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  itemTotal: {
    width: '80px',
    textAlign: 'right',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#27ae60',
  },
  removeButton: {
    width: '32px',
    height: '32px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#fee',
    color: '#e74c3c',
    cursor: 'pointer',
    fontSize: '14px',
  },
  summary: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    color: '#7f8c8d',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#2c3e50',
    paddingTop: '12px',
    borderTop: '1px solid #dee2e6',
    marginBottom: '20px',
  },
  checkoutButton: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#27ae60',
    border: 'none',
    borderRadius: '4px',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '40px 20px',
  },
  emptyIcon: {
    fontSize: '64px',
    color: '#bdc3c7',
    display: 'block',
    marginBottom: '16px',
  },
  emptyTitle: {
    margin: '0 0 8px 0',
    color: '#2c3e50',
  },
  emptyText: {
    margin: 0,
    color: '#7f8c8d',
  },
  noContext: {
    textAlign: 'center',
    padding: '40px 20px',
    backgroundColor: '#fff3cd',
    borderRadius: '8px',
  },
};

export default Cart;
