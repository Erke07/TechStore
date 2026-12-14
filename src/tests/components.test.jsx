// Checks visible product, search, and empty-state behavior.
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import EmptyState from '../components/EmptyState.jsx';
const product = { id: 1, title: 'Phone One', category: 'phones', price: 10, thumbnail: '/phone.jpg' };
describe('store components', () => {
  it('shows a product title and price', () => { render(<MemoryRouter><ProductCard product={product} favourite={false} onFavourite={() => {}} onAdd={() => {}} /></MemoryRouter>); expect(screen.getByText('Phone One')).toBeInTheDocument(); expect(screen.getByText('$10.00')).toBeInTheDocument(); });
  it('reports search text changes', () => { const change = vi.fn(); render(<SearchBar value="" onChange={change} />); fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'laptop' } }); expect(change).toHaveBeenCalledWith('laptop'); });
  it('shows an empty state message', () => { render(<EmptyState title="No matches">Try another search.</EmptyState>); expect(screen.getByText('Try another search.')).toBeInTheDocument(); });
});
