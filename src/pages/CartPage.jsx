// Shows cart contents and links to checkout.
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/formatPrice.js';
export default function CartPage() { const { items, removeItem, changeQuantity } = useCart(); const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0); return <section><h1>Your cart</h1>{!items.length ? <EmptyState title="Your cart is empty">Add a product and it will appear here.</EmptyState> : <><div className="cart-list">{items.map((item) => <CartItem key={item.id} item={item} onRemove={removeItem} onQuantity={changeQuantity} />)}</div><div className="cart-total"><strong>Total: {formatPrice(total)}</strong><Link className="button-link" to="/checkout">Continue to checkout</Link></div></>}</section>; }
