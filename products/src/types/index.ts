/**
 * Types for Products microfrontend
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
}

export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export interface ProductListProps {
  onAddToCart?: (product: Product) => void;
}
