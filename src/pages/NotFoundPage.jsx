// Explains that the requested page does not exist.
import { Link } from 'react-router-dom';
export default function NotFoundPage() { return <section className="status"><p className="eyebrow">404</p><h1>Page not found</h1><p>That address does not match a TechStore page.</p><Link to="/">Return home</Link></section>; }
