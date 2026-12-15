// Filters and orders products using simple user-facing choices.
export function filterAndSortProducts(products, search, category, sort) {
  return products.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) && (!category || item.category === category))
    .sort((a, b) => sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : a.title.localeCompare(b.title));
}
