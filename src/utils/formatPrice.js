// Formats product prices as readable US dollar amounts.
export function formatPrice(value) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value); }
