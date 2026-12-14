// Wraps each route with the shared header, skip link, and footer.
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
export default function Layout() { const { theme } = useTheme(); useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]); return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" className="container"><Outlet /></main><Footer /></>; }
