// Starts the app with shared state providers and the router.
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { FavouritesProvider } from './context/FavouritesContext.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider><CartProvider><FavouritesProvider><BrowserRouter><App /></BrowserRouter></FavouritesProvider></CartProvider></ThemeProvider>
  </React.StrictMode>
);
