// Provides the site navigation and theme switch on every page.
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useFavourites } from '../context/FavouritesContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
export default function Header() {
  const { items } = useCart(); const { items: saved } = useFavourites(); const { theme, toggleTheme } = useTheme();
  return <header className="site-header"><NavLink className="brand" to="/">TechStore</NavLink><nav aria-label="Main navigation" className="nav-links"><NavLink to="/products">Products</NavLink><NavLink to="/favourites">Favourites ({saved.length})</NavLink><NavLink to="/cart">Cart ({items.reduce((sum, item) => sum + item.quantity, 0)})</NavLink></nav><button className="theme-button" onClick={toggleTheme} aria-label="Toggle color theme">{theme === 'light' ? 'Dark' : 'Light'} mode</button></header>;
}
