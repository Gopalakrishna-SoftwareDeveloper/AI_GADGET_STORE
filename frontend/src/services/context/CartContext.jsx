import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gadget-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("gadget-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item._id === product._id);

      if (existing) {
        return previous.map((item) =>
          item._id === product._id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previous) =>
      previous.filter((item) => item._id !== id)
    );
  };

  const updateQuantity = (id, quantity) => {
    setCart((previous) =>
      previous.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.min(item.stock, Math.max(1, quantity)) }
          : item
      )
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};