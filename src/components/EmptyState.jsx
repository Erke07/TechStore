// Explains when a page has no matching content.
export default function EmptyState({ title = 'Nothing here yet', children }) { return <section className="status"><h2>{title}</h2><p>{children}</p></section>; }
