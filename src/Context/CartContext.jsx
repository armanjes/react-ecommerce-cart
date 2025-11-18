import { createContext, useContext, useEffect, useMemo, useState } from "react";

const cartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedItem = localStorage.getItem("cart");
    return savedItem ? JSON.parse(savedItem) : []
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        // If product exists → increase quantity
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      // New product → add qty = 1
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const deleteProduct = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const incrementQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.min(item.qty + 1, 4) } : item
      )
    );
  };

  const decrementQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(item.qty - 1, 1) } : item
      )
    );
  };

  const totalQty = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart]
  );
  const subTotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty * item.price, 0),
    [cart]
  );

  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);

  return (
    <cartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        deleteProduct,
        totalQty,
        incrementQty,
        decrementQty,
        subTotal,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}

export function useCart() {
  return useContext(cartContext);
}
