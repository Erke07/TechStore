// Shows products the shopper has saved for later.
import ProductList from '../components/ProductList.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useFavourites } from '../context/FavouritesContext.jsx';
import { useCart } from '../context/CartContext.jsx';
export default function FavouritesPage() { const { items, toggleFavourite } = useFavourites(); const { addItem } = useCart(); return <section><h1>Your favourites</h1>{items.length ? <ProductList products={items} favourites={items} onFavourite={toggleFavourite} onAdd={addItem} /> : <EmptyState title="No saved products">Use the save button on a product to keep it here.</EmptyState>}</section>; }
