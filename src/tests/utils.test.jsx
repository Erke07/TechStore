// Checks price formatting and product filter/sort behavior.
import { describe, expect, it } from 'vitest';
import { formatPrice } from '../utils/formatPrice.js';
import { filterAndSortProducts } from '../utils/products.js';
const products = [{ id: 1, title: 'Phone', category: 'phones', price: 20 }, { id: 2, title: 'Audio', category: 'audio', price: 10 }];
describe('product utilities', () => {
  it('formats a price as dollars', () => expect(formatPrice(12)).toBe('$12.00'));
  it('filters by title and category', () => expect(filterAndSortProducts(products, 'phone', 'phones', 'name')).toHaveLength(1));
  it('sorts prices from low to high', () => expect(filterAndSortProducts(products, '', '', 'price-asc')[0].price).toBe(10));
});
