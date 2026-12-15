// Loads products and categories, then applies search, filter, and sort choices.
import { useCallback, useEffect, useMemo, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import SortSelect from '../components/SortSelect.jsx';
import ProductList from '../components/ProductList.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavourites } from '../context/FavouritesContext.jsx';
import { filterAndSortProducts } from '../utils/products.js';
export default function ProductsPage() {
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=100');
  const categoriesResult = useFetch('https://dummyjson.com/products/category-list');
  const [search, setSearch] = useState(''); const [typedSearch, setTypedSearch] = useState(''); const [category, setCategory] = useState(''); const [sort, setSort] = useState('name');
  // A short timer groups fast keystrokes and avoids filtering on every key press.
  useEffect(() => { const timer = setTimeout(() => setSearch(typedSearch), 250); return () => clearTimeout(timer); }, [typedSearch]);
  // Cache the derived catalogue until the API data or a filter choice changes.
  const results = useMemo(() => filterAndSortProducts(data?.products || [], search, category, sort), [data, search, category, sort]);
  const { addItem } = useCart(); const { items, toggleFavourite } = useFavourites();
  // Stable handlers help memoized child controls avoid needless redraws.
  const updateSearch = useCallback((value) => setTypedSearch(value), []);
  const updateCategory = useCallback((value) => setCategory(value), []);
  const updateSort = useCallback((value) => setSort(value), []);
  return <section><div className="page-heading"><div><p className="eyebrow">TechStore collection</p><h1>All products</h1></div></div><div className="filters"><SearchBar value={typedSearch} onChange={updateSearch} /><CategoryFilter categories={categoriesResult.data || []} value={category} onChange={updateCategory} /><SortSelect value={sort} onChange={updateSort} /></div>{(loading || categoriesResult.loading) && <Spinner />}{(error || categoriesResult.error) && <ErrorMessage message={error || categoriesResult.error} />}{!loading && !error && results.length === 0 && <EmptyState title="No products found">Try another search or category.</EmptyState>}{!loading && !error && results.length > 0 && <ProductList products={results} favourites={items} onFavourite={toggleFavourite} onAdd={addItem} />}</section>;
}

