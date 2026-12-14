// Defines the shop routes and lazy-loads pages to reduce the first download.
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Spinner from './components/Spinner.jsx';
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductsPage = lazy(() => import('./pages/ProductsPage.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const FavouritesPage = lazy(() => import('./pages/FavouritesPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
export default function App() { return <Suspense fallback={<Spinner />}><Routes><Route element={<Layout />}><Route path="/" element={<HomePage />} /><Route path="/products" element={<ProductsPage />} /><Route path="/products/:id" element={<ProductPage />} /><Route path="/favourites" element={<FavouritesPage />} /><Route path="/cart" element={<CartPage />} /><Route path="/checkout" element={<CheckoutPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></Suspense>; }
