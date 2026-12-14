// Provides the selected color theme to every page.
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
const ThemeContext = createContext(null);
export function ThemeProvider({ children }) { const [theme, setTheme] = useLocalStorage('techstore-theme', 'light'); const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light'); return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>; }
export function useTheme() { return useContext(ThemeContext); }
