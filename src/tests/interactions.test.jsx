// Checks checkout validation and the save-favourite interaction.
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import CheckoutPage from '../pages/CheckoutPage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CartProvider } from '../context/CartContext.jsx';
const product = { id: 1, title: 'Phone One', category: 'phones', price: 10, thumbnail: '/phone.jpg' };
describe('shop interactions', () => {
  it('shows validation errors and disables checkout until details are valid', () => { render(<CartProvider><CheckoutPage /></CartProvider>); expect(screen.getByRole('button', { name: 'Place order' })).toBeDisabled(); fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'bad' } }); expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument(); });
  it('lets the shopper save a product', () => { let saved = false; const toggle = () => { saved = !saved; }; const { rerender } = render(<MemoryRouter><ProductCard product={product} favourite={saved} onFavourite={toggle} onAdd={() => {}} /></MemoryRouter>); fireEvent.click(screen.getByRole('button', { name: '♡ Save' })); rerender(<MemoryRouter><ProductCard product={product} favourite={saved} onFavourite={toggle} onAdd={() => {}} /></MemoryRouter>); expect(screen.getByRole('button', { name: '♥ Saved' })).toBeInTheDocument(); });
});


