// Shows the storefront introduction and a few products from the API.
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import ProductList from '../components/ProductList.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavourites } from '../context/FavouritesContext.jsx';
export default function HomePage() { const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=4'); const { addItem } = useCart(); const { items, toggleFavourite } = useFavourites(); return <><section className="hero"><p className="eyebrow">Everyday tech, made easy</p><h1>Find your next favourite device.</h1><p>Shop headphones, phones, laptops and more from the TechStore collection.</p><Link className="button-link" to="/products">Browse all products</Link></section><section><div className="section-heading"><h2>Popular picks</h2><Link to="/products">See all products →</Link></div>{loading && <Spinner />}{error && <ErrorMessage message={error} />}{data?.products?.length === 0 && <p>No products are available.</p>}{data?.products && <ProductList products={data.products} favourites={items} onFavourite={toggleFavourite} onAdd={addItem} />}</section></>; }
