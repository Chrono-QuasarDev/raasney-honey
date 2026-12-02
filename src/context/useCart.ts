import { createContext, useContext } from "react";
import type { ProductVariant } from "../data/products";

export interface CartItem {
  variantId: ProductVariant["id"];
  quantity: number;
}

export interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  totalItems: number;
  totalPrice: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (variantId: ProductVariant["id"]) => void;
  updateQuantity: (variantId: ProductVariant["id"], delta: number) => void;
  clearCart: () => void;
  getVariant: (variantId: ProductVariant["id"]) => ProductVariant;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
