import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// --- Types ---
// Product type from your products list
export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  oldPrice?: number;
  rating?: number;
  [key: string]: any; // To allow additional product properties
}

// Cart item type (exported so it can be used elsewhere)
export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  cartId: string;
}

// Context type (exported for clarity)
export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, newQuantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  discountPercent: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

// Props for the provider
interface CartProviderProps {
  children: ReactNode;
}

// --- Context ---
const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedSize = "Medium",
    selectedColor = "#000000"
  ) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingIndex].quantity += quantity;
        return updatedItems;
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity,
          selectedSize,
          selectedColor,
          cartId: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
        },
      ];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartId === cartId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const discountPercent = 20;
  const discount = subtotal * (discountPercent / 100);
  const deliveryFee = subtotal > 200 ? 0 : 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        discount,
        discountPercent,
        deliveryFee,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook to use cart
export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
