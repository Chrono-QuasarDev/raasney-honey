import { useState, type ReactNode } from "react";
import { PRODUCT_VARIANTS, type ProductVariant } from "../data/products";
import { CartContext, type CartItem } from "./useCart";

/** Provides global cart state and derived totals across all storefront pages. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    { variantId: "large", quantity: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const getVariant = (variantId: ProductVariant["id"]): ProductVariant => {
    return (
      PRODUCT_VARIANTS.find((v) => v.id === variantId) ?? PRODUCT_VARIANTS[0]
    );
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const addToCart = (variantId: ProductVariant["id"]) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.variantId === variantId);
      if (existing) {
        return prev.map((item) =>
          item.variantId === variantId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { variantId, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (variantId: ProductVariant["id"], delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + getVariant(item.variantId).price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        totalItems,
        totalPrice,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        updateQuantity,
        clearCart,
        getVariant,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
