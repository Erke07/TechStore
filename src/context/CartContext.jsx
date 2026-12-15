// Shares the shopping cart and its update actions across pages.
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('techstore-cart', []);
  const addItem = (product) => setItems((old) => old.some((item) => item.id === product.id) ? old.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...old, { ...product, quantity: 1 }]);
  const removeItem = (id) => setItems((old) => old.filter((item) => item.id !== id));
  const changeQuantity = (id, quantity) => setItems((old) => old.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  return <CartContext.Provider value={{ items, addItem, removeItem, changeQuantity, clearCart: () => setItems([]) }}>{children}</CartContext.Provider>;
}
export function useCart() { return useContext(CartContext); }
