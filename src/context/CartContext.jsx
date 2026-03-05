import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const c = localStorage.getItem("cl_cart");
    return c ? JSON.parse(c) : [];
  });

  const save = (updated) => {
    setCart(updated);
    localStorage.setItem("cl_cart", JSON.stringify(updated));
  };

  const addToCart = (product) => {
    const exists = cart.find((i) => i.id === product.id);
    if (exists) {
      save(cart.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      save([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => save(cart.filter((i) => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    save(cart.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const clearCart = () => save([]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + (i.salePrice || i.price) * i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);