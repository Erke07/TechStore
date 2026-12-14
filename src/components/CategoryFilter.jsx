// Lets shoppers choose a product category.
export default function CategoryFilter({ categories, value, onChange }) { return <label className="field">Category<select value={value} onChange={(event) => onChange(event.target.value)}><option value="">All categories</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>; }
