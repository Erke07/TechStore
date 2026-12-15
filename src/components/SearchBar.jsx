// Lets shoppers find products by title.
export default function SearchBar({ value, onChange }) { return <label className="field">Search products<input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search by title" /></label>; }
