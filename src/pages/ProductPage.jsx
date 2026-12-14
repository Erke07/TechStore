// Shows details for one product, with a compound quick-view dialog.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { formatPrice } from '../utils/formatPrice.js';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Modal from '../components/Modal.jsx';
import { useCart } from '../context/CartContext.jsx';
export default function ProductPage() { const { id } = useParams(); const { data, loading, error } = useFetch(`https://dummyjson.com/products/${id}`); const [open, setOpen] = useState(false); const { addItem } = useCart(); if (loading) return <Spinner />; if (error) return <ErrorMessage message={error} />; if (!data?.id) return <p className="status">Product not found.</p>; return <section className="detail"><img src={data.thumbnail} alt={data.title} /><div><Link to="/products">← Back to products</Link><p className="eyebrow">{data.category}</p><h1>{data.title}</h1><p className="price">{formatPrice(data.price)}</p><p>{data.description}</p><p>Rating: {data.rating} / 5 · {data.stock} in stock</p><div className="button-row"><button onClick={() => addItem(data)}>Add to cart</button><button className="secondary" onClick={() => setOpen(true)}>Quick view description</button></div></div>{open && <Modal onClose={() => setOpen(false)}><Modal.Header>{data.title}</Modal.Header><Modal.Body><p>{data.description}</p><p>Brand: {data.brand || 'TechStore selection'}</p><p>Category: {data.category}</p></Modal.Body><Modal.Footer><button onClick={() => setOpen(false)}>Close</button></Modal.Footer></Modal>}</section>; }
