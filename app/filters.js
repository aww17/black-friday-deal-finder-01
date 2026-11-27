export const emptyFilters = () => ({ q: '', category: '', store: '', min: 0, sort: 'picks', signal: '', saved: false });

export function readFilters(hash) {
  const query = new URLSearchParams(hash.split('?')[1] || '');
  const value = emptyFilters();
  for (const key of ['q', 'category', 'store', 'sort', 'signal']) {
    if (query.has(key)) value[key] = query.get(key);
  }
  value.min = Math.max(0, Number(query.get('min')) || 0);
  value.saved = query.get('saved') === '1';
  return value;
}

export function filterHash(filters) {
  const query = new URLSearchParams();
  const defaults = emptyFilters();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== defaults[key]) query.set(key, key === 'saved' ? '1' : value);
  }
  return '#/' + (query.size ? '?' + query.toString() : '');
}

export function selectDeals(deals, filters, saved) {
  const words = filters.q.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const result = deals.filter(deal =>
    words.every(word => deal.title.toLocaleLowerCase().includes(word)) &&
    (!filters.category || deal.category === filters.category) &&
    (!filters.store || deal.store === filters.store) &&
    deal.discount >= filters.min &&
    (!filters.saved || saved.has(deal.id)) &&
    (filters.signal !== 'low' || deal.verdict === 'NEW LOW') &&
    (filters.signal !== 'budget' || deal.price < 100)
  );
  const sorts = {
    discount: (a, b) => b.discount - a.discount,
    saving: (a, b) => (b.was - b.price) - (a.was - a.price),
    price: (a, b) => a.price - b.price,
  };
  if (sorts[filters.sort]) result.sort(sorts[filters.sort]);
  return result;
}

export function hasFilters(filters) {
  return Object.entries(filters).some(([key, value]) => key !== 'sort' && value !== emptyFilters()[key]);
}
