/**
 * TypeScript ambient modules for Module Federation remotes
 *
 * These declarations allow TypeScript to understand the structure
 * of dynamically loaded remote modules.
 */

declare module 'products/ProductList' {
  import { FC } from 'react';
  import { Product } from '../index';

  export interface ProductListProps {
    onAddToCart?: (product: Product) => void;
  }

  const ProductList: FC<ProductListProps>;
  export default ProductList;
}

declare module 'products/ProductCard' {
  import { FC } from 'react';
  import { Product } from '../index';

  export interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
  }

  const ProductCard: FC<ProductCardProps>;
  export default ProductCard;
}

declare module 'cart/Cart' {
  import { FC } from 'react';
  import { AppContextType } from '../index';

  export interface CartProps {
    appContext?: AppContextType;
  }

  const Cart: FC<CartProps>;
  export default Cart;
}

declare module 'cart/CartWidget' {
  import { FC } from 'react';

  export interface CartWidgetProps {
    itemCount?: number;
  }

  const CartWidget: FC<CartWidgetProps>;
  export default CartWidget;
}
