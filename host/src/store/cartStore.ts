/**
 * Cart Store - Zustand store for shared state between microfrontends
 */

import { create } from 'zustand';
import { CartState, CartItem, Product, AppContextType } from '../types';

interface CartStore extends CartState {
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getAppContext: () => AppContextType;
}

function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  total: 0,

  addToCart: (product: Product) => {
    console.log('[Host Store] Adding product to cart:', product.name);

    set((state) => {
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
    });
  },

  removeFromCart: (productId: string) => {
    console.log('[Host Store] Removing product from cart, ID:', productId);

    set((state) => {
      const updatedItems = state.items.filter(item => item.product.id !== productId);
      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    });
  },

  updateQuantity: (productId: string, quantity: number) => {
    console.log('[Host Store] Updating quantity for product:', productId, 'to:', quantity);

    set((state) => {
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
    });
  },

  clearCart: () => {
    console.log('[Host Store] Clearing cart');
    set({ items: [], total: 0 });
  },

  getAppContext: (): AppContextType => {
    const state = get();
    return {
      cart: {
        items: state.items,
        total: state.total,
      },
      addToCart: state.addToCart,
      removeFromCart: state.removeFromCart,
      updateQuantity: state.updateQuantity,
      clearCart: state.clearCart,
    };
  },
}));
