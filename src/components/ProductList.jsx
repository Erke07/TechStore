// Arranges product cards into a responsive grid.
import ProductCard from './ProductCard.jsx';
export default function ProductList({ products, favourites, onFavourite, onAdd }) { return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} favourite={favourites.some((item) => item.id === product.id)} onFavourite={onFavourite} onAdd={onAdd} />)}</div>; }
