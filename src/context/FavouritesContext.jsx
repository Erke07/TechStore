// Shares saved products and toggle actions across pages.
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
const FavouritesContext = createContext(null);
export function FavouritesProvider({ children }) { const [items, setItems] = useLocalStorage('techstore-favourites', []); const toggleFavourite = (product) => setItems((old) => old.some((item) => item.id === product.id) ? old.filter((item) => item.id !== product.id) : [...old, product]); return <FavouritesContext.Provider value={{ items, toggleFavourite }}>{children}</FavouritesContext.Provider>; }
export function useFavourites() { return useContext(FavouritesContext); }
