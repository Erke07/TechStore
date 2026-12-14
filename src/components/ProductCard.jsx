// Displays one product with actions to save or buy it.
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice.js';
// Memo avoids re-rendering unchanged cards when the product grid updates.
function ProductCard({ product, favourite, onFavourite, onAdd }) { return <article className="product-card"><Link to={`/products/${product.id}`} className="product-image"><img src={product.thumbnail} alt={product.title} loading="lazy" /></Link><div className="product-info"><p className="muted">{product.category}</p><h3><Link to={`/products/${product.id}`}>{product.title}</Link></h3><p className="price">{formatPrice(product.price)}</p><div className="card-actions"><button onClick={() => onFavourite(product)} aria-pressed={favourite}>{favourite ? '♥ Saved' : '♡ Save'}</button><button onClick={() => onAdd(product)}>Add to cart</button></div></div></article>; }
export default memo(ProductCard);
