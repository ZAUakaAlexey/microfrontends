/**
 * App component for standalone mode
 *
 * Used when Cart runs independently from Host.
 * Provides its own state management for testing.
 */

import React, { useReducer, useMemo } from 'react';
import Cart from './components/Cart';
import CartWidget from './components/CartWidget';
import { CartState, Product, AppContextType } from './types';

type CartAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const initialState: CartState = {
  items: [
    {
      product: {
        id: '1',
        name: 'Wireless Headphones',
        price: 99.99,
        description: 'High-quality wireless headphones',
      },
      quantity: 2,
    },
    {
      product: {
        id: '2',
        name: 'Mechanical Keyboard',
        price: 149.99,
        description: 'RGB mechanical keyboard',
      },
      quantity: 1,
    },
  ],
  total: 349.97,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const product = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);

      if (existingItem) {
        const updatedItems = state.items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return {
          items: updatedItems,
          total: calculateTotal(updatedItems),
        };
      } else {
        const newItems = [...state.items, { product, quantity: 1 }];
        return {
          items: newItems,
          total: calculateTotal(newItems),
        };
      }
    }

    case 'REMOVE_FROM_CART': {
      const updatedItems = state.items.filter(item => item.product.id !== action.payload);
      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;

      if (quantity <= 0) {
        const updatedItems = state.items.filter(item => item.product.id !== productId);
        return {
          items: updatedItems,
          total: calculateTotal(updatedItems),
        };
      }

      const updatedItems = state.items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      );
      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    }

    case 'CLEAR_CART':
      return { items: [], total: 0 };

    default:
      return state;
  }
}

function calculateTotal(items: CartState['items']): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

const App: React.FC = () => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const appContext = useMemo<AppContextType>(
    () => ({
      cart,
      addToCart: (product: Product) => dispatch({ type: 'ADD_TO_CART', payload: product }),
      removeFromCart: (productId: string) => dispatch({ type: 'REMOVE_FROM_CART', payload: productId }),
      updateQuantity: (productId: string, quantity: number) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }),
    [cart]
  );

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>Cart Microfrontend</h1>
          <span style={styles.badge}>Standalone Mode</span>
        </div>
        <CartWidget itemCount={totalItems} />
      </header>

      <main style={styles.main}>
        <Cart appContext={appContext} />
      </main>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '1px solid #ecf0f1',
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  title: {
    fontSize: '28px',
    color: '#e74c3c',
    margin: 0,
  },
  badge: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  main: {
    marginBottom: '32px',
  },
};

export default App;
