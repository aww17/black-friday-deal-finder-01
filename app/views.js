import { deals, source, checkedAt } from './data.js';
import { hasFilters } from './filters.js';

export const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = value => '$' + value.toLocaleString('en-US', { maximumFractionDigits: 2 });
export const percent = value => value.toFixed(1) + '%';
export const signalClass = value => ({ 'NEW LOW': 'low', 'STRONG PRICE': 'strong', 'ROUTINE SALE': 'routine', 'INFLATED': 'inflated' }[value]);
export const categories = ['Audio', 'TVs', 'Laptops', 'Gaming', 'Wearables', 'Smart home', 'Kitchen', 'Home', 'Tablets'];
export const checkTime = checkedAt.slice(11, 16) + ' EET';
const storeOptions = [...new Set(deals.map(deal => deal.store))].sort();

function options(values, selected) {
  return values.map(value => `<option value="${escape(value)}" ${value === selected ? 'selected' : ''}>${escape(value)}</option>`).join('');
}

function saveButton(deal, saved) {
  const active = saved.has(deal.id);
  return `<button class="save-button ${active ? 'is-saved' : ''}" type="button" data-save="${deal.id}" aria-pressed="${active}" aria-label="${active ? 'Unsave' : 'Save'} ${escape(deal.title)}">${active ? '♥' : '♡'}</button>`;
}

export function card(deal, saved) {
  return `<article class="deal-card" data-id="${deal.id}">
    <div class="card-top"><span class="verdict ${signalClass(deal.verdict)}"><span aria-hidden="true">${deal.verdict === 'NEW LOW' ? '↘' : deal.verdict === 'INFLATED' ? '!' : '•'}</span> ${deal.verdict}</span>${saveButton(deal, saved)}</div>
    <div class="card-category">${escape(deal.category)} <span>/</span> ${escape(deal.store)}</div>
    <h3><a href="#/deal/${deal.id}">${escape(deal.title)}</a></h3>
    <div class="price-line"><strong>${money(deal.price)}</strong><del>${money(deal.was)}</del><span class="discount">−${percent(deal.discount)}</span></div>
    <p class="card-evidence">${escape(deal.evidence)}</p>
    <div class="card-meta"><span title="27 November 2026, Eastern European Time">✓ ${checkTime}</span><a href="#/deal/${deal.id}" aria-label="Source for ${escape(deal.title)}">${source.name} ↗</a></div>
    <a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">Shop ${escape(deal.store)} <span aria-hidden="true">↗</span></a>
  </article>`;
}

export function board(filters) {
  return `<section class="hero"><div><p class="eyebrow">THE SAVINGS, WITHOUT THE SPIN.</p><h1>Good deals. <em>Clear evidence.</em></h1><p class="hero-description">Checked prices for a very noisy shopping day.</p></div><div class="hero-numbers"><div><strong>28</strong><span>checked deals</span></div><div><strong>06</strong><span>US stores</span></div><div><strong>09</strong><span>categories</span></div></div></section>
    <section class="finder" aria-label="Find deals">
      <div class="filter-bar"><label class="search-label"><span class="control-label">FIND SOMETHING GOOD</span><span class="search-wrap"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Search products…" value="${escape(filters.q)}" autocomplete="off" aria-label="Search by product name"><kbd>/</kbd></span></label>
        <label><span class="control-label">STORE</span><select id="store"><option value="">All stores</option>${options(storeOptions, filters.store)}</select></label>
        <label><span class="control-label">MIN. DISCOUNT</span><select id="min-discount">${[0, 20, 30, 40, 50, 60].map(value => `<option value="${value}" ${filters.min === value ? 'selected' : ''}>${value ? value + '% or more' : 'Any discount'}</option>`).join('')}</select></label>
        <label><span class="control-label">SORT BY</span><select id="sort">${[['picks', 'Our shortlist'], ['discount', 'Biggest discount'], ['saving', 'Biggest saving'], ['price', 'Lowest price']].map(([value, label]) => `<option value="${value}" ${filters.sort === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      </div>
      <div class="board-layout"><aside class="sidebar"><p class="control-label">EXPLORE THE BOARD</p><div class="desktop-categories" role="group" aria-label="Filter by category"><button type="button" class="category-button ${!filters.category ? 'active' : ''}" data-category="" aria-pressed="${!filters.category}">All categories <span>28</span></button>${categories.map(category => `<button type="button" class="category-button ${filters.category === category ? 'active' : ''}" data-category="${category}" aria-pressed="${filters.category === category}">${category}<span>${deals.filter(deal => deal.category === category).length}</span></button>`).join('')}</div><label class="mobile-category"><span class="sr-only">Category</span><select id="category"><option value="">All categories · 28</option>${options(categories, filters.category)}</select></label><div class="sidebar-note"><span class="note-spark" aria-hidden="true">✳</span><h2>Not every sale<br>is a steal.</h2><p>Look for the verdict.<br>We flag raised list prices and ordinary discounts, too.</p><a href="#/method">Our price policy ↗</a></div></aside>
      <div class="results"><div class="results-toolbar"><p id="result-count" role="status" aria-live="polite"></p><div class="quick-filters" role="group" aria-label="Quick filters"><button type="button" data-signal="" class="${!filters.signal ? 'active' : ''}" aria-pressed="${!filters.signal}">All deals</button><button type="button" data-signal="low" class="${filters.signal === 'low' ? 'active' : ''}" aria-pressed="${filters.signal === 'low'}">↘ New lows</button><button type="button" data-signal="budget" class="${filters.signal === 'budget' ? 'active' : ''}" aria-pressed="${filters.signal === 'budget'}">Under $100</button></div></div>
      <div id="active-filters" class="active-filters" ${hasFilters(filters) ? '' : 'hidden'}></div><div class="deal-grid" id="deal-grid"></div><div class="board-end"><span>YOU’VE REACHED THE END OF THE SHORTLIST.</span><p>Every price was read on 27 Nov at ${checkTime}.<br>Quoted from the source; availability and checkout totals can change.</p></div></div></div>
    </section>`;
}

export function renderResults(results, filters, saved) {
  document.querySelector('#result-count').innerHTML = `<strong>${results.length}</strong> ${filters.saved ? 'saved deals' : 'deals'} <span> / 28 checked</span>`;
  document.querySelector('#deal-grid').innerHTML = results.length ? results.map(deal => card(deal, saved)).join('') : `<div class="empty-state"><span aria-hidden="true">⌕</span><h2>No deals in this field.</h2><p>${filters.saved ? 'Save a deal with the heart button to keep it here.' : 'Try a shorter search or loosen a filter.'}</p><button type="button" data-reset>Show all 28 deals</button></div>`;
  const active = document.querySelector('#active-filters');
  active.hidden = !hasFilters(filters);
  active.innerHTML = `<span>${[filters.q && `Search: ${filters.q}`, filters.category, filters.store, filters.min && `${filters.min}%+ off`, filters.signal === 'low' && 'New lows', filters.signal === 'budget' && 'Under $100', filters.saved && 'Saved only'].filter(Boolean).map(escape).join(' · ')}</span><button type="button" data-reset>Clear filters ×</button>`;
}

export function detail(deal, saved, backHash) {
  const related = deals.filter(item => item.category === deal.category && item.id !== deal.id).slice(0, 3);
  return `<div class="detail-page"><a class="back-link" href="${escape(backHash)}">← Back to the deal board</a><div class="detail-heading"><p class="eyebrow">${escape(deal.category)} <span>/</span> ${escape(deal.store)}</p><h1>${escape(deal.title)}</h1><p>${escape(deal.description)}</p></div>
    <div class="detail-layout"><div class="detail-story"><section class="verdict-panel ${signalClass(deal.verdict)}"><span class="verdict ${signalClass(deal.verdict)}">${deal.verdict === 'NEW LOW' ? '↘' : '•'} ${deal.verdict}</span><h2>Why this price is worth a look</h2><p>${escape(deal.evidence)}</p><small>Our assessment of the cited evidence. We do not maintain an independent price-history database.</small></section><section class="detail-section"><span class="section-number">01</span><div><h2>Before you buy</h2><p>${escape(deal.condition)}</p></div></section><section class="detail-section"><span class="section-number">02</span><div><h2>Follow the evidence</h2><p><strong>${source.name}</strong> · ${source.title}</p><code>${source.locator}</code><p>${source.method}</p><p class="check-stamp">✓ Read on Friday, 27 November 2026 at ${checkTime} (UTC+02:00)</p></div></section></div>
    <aside class="purchase-panel"><p class="control-label">PRICE AT ${escape(deal.store.toUpperCase())}</p><div class="detail-price">${money(deal.price)}</div><div class="detail-was"><del>${money(deal.was)}</del><span class="discount">−${percent(deal.discount)}</span></div><div class="saving-line">You save <strong>${money(deal.was - deal.price)}</strong><span>vs. source reference</span></div><a class="buy-button" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">Go to ${escape(deal.store)} <span aria-hidden="true">↗</span></a><button class="save-detail" type="button" data-save="${deal.id}" aria-pressed="${saved.has(deal.id)}">${saved.has(deal.id) ? '♥ Saved to your shortlist' : '♡ Save for later'}</button><p class="purchase-note">Source-reported price · USD<br>Checked 27 Nov, ${checkTime}<br>Tax &amp; shipping may be extra.</p><a class="policy-link" href="#/method">How we assess a deal ↗</a></aside></div>
    ${related.length ? `<section class="related"><div class="section-title"><h2>More in ${escape(deal.category.toLowerCase())}</h2><a href="#/?category=${encodeURIComponent(deal.category)}">Explore category ↗</a></div><div class="deal-grid">${related.map(item => card(item, saved)).join('')}</div></section>` : ''}</div>`;
}

export function methodology() {
  return `<article class="method-page"><a class="back-link" href="#/">← Back to the deal board</a><p class="eyebrow">THE PRICEFIELD APPROACH</p><h1>A discount needs<br><em>a little context.</em></h1><p class="method-lead">A useful deal is more than a large crossed-out number. Here is exactly what this board knows, and where the evidence stops.</p><div class="method-columns"><section><h2>One day. One honest snapshot.</h2><p>All 28 offers were read in ${source.name}’s current Black Friday 2026 roundup on 27 November 2026 at ${checkTime}. The roundup names each retailer and provides the product links used here. The eight starter offers were excluded.</p><p>Retailer checkout was not independently verified. Walmart’s product page returned a robot challenge and the Best Buy product-page request failed. The roundup is the price source for every listing. Stock, sellers, colors and delivery can change.</p><code>${source.locator}</code><p>Source prices and reference prices are quoted as reported, in whole US dollars. Percentage savings are calculated from those two numbers and rounded to one decimal place. Tax and shipping are excluded.</p></section><section><h2>Read the verdict, then the evidence.</h2><div class="method-verdict"><span class="verdict low">↘ NEW LOW</span><p>The source explicitly identifies a record price. This is its price-history claim, not our own tracking.</p></div><div class="method-verdict"><span class="verdict strong">• STRONG PRICE</span><p>A substantial reduction against the cited reference, or an explicit favorable comparison. A historical low is not established.</p></div><div class="method-verdict"><span class="verdict routine">• ROUTINE SALE</span><p>A modest cut, limited supporting history, or an ongoing cost that deserves more attention than the initial discount.</p></div><div class="method-verdict"><span class="verdict inflated">! INFLATED</span><p>The source documents a raised reference price. We show the headline arithmetic and explain the smaller saving against the earlier reference.</p></div></section></div><section class="method-bottom"><h2>Built for a quieter browse.</h2><p>Search, filters, sorting and saved deals run on your device. Nothing on this site requests a remote feed, ad, image or tracking service. Saved deals use this browser’s local storage when available. Store links open the retailer in a new tab; Pricefield adds no affiliate parameters.</p><a class="buy-button" href="#/">Explore all 28 deals <span>↗</span></a></section></article>`;
}
