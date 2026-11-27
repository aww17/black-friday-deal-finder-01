import { deals } from './data.js';
import { emptyFilters, readFilters, filterHash, selectDeals } from './filters.js';
import { board, renderResults, detail, methodology } from './views.js';

const content = document.querySelector('#content');
let filters = readFilters(location.hash);
let lastBoard = filterHash(filters);
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem('pricefield-saved') || '[]');
  if (Array.isArray(stored)) saved = new Set(stored.filter(id => deals.some(deal => deal.id === id)));
} catch { /* Browsing still works when local storage is unavailable. */ }

function updateSavedCount() {
  document.querySelector('#saved-count').textContent = saved.size;
  document.querySelector('#saved-nav').setAttribute('aria-pressed', String(filters.saved && !location.hash.startsWith('#/deal/')));
}

function updateBoard() {
  renderResults(selectDeals(deals, filters, saved), filters, saved);
  document.querySelectorAll('[data-category]').forEach(button => {
    const active = button.dataset.category === filters.category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
  document.querySelectorAll('[data-signal]').forEach(button => {
    const active = button.dataset.signal === filters.signal;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
  updateSavedCount();
  lastBoard = filterHash(filters);
  history.replaceState(null, '', lastBoard);
}

function route() {
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/deal\/([^?]+)$/);
  if (match) {
    const deal = deals.find(item => item.id === match[1]);
    content.innerHTML = deal ? detail(deal, saved, lastBoard) : '<section class="empty-state"><h1>This deal is not on the board.</h1><a href="#/">Return to all deals →</a></section>';
    document.title = deal ? `${deal.title} — Pricefield` : 'Deal not found — Pricefield';
  } else if (hash === '#/method') {
    content.innerHTML = methodology();
    document.title = 'Our sources & price policy — Pricefield';
  } else {
    filters = readFilters(hash);
    content.innerHTML = board(filters);
    updateBoard();
    document.title = 'Pricefield — Good deals. Clear evidence.';
  }
  updateSavedCount();
  window.scrollTo(0, 0);
}

function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => element.classList.remove('visible'), 2300);
}

content.addEventListener('input', event => {
  if (event.target.id === 'search') {
    filters.q = event.target.value;
    updateBoard();
  }
});

content.addEventListener('change', event => {
  const keys = { store: 'store', category: 'category', 'min-discount': 'min', sort: 'sort' };
  const key = keys[event.target.id];
  if (key) {
    filters[key] = key === 'min' ? Number(event.target.value) : event.target.value;
    updateBoard();
  }
});

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.save) {
    const id = button.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem('pricefield-saved', JSON.stringify([...saved])); } catch { /* Session-only fallback. */ }
    const scroll = window.scrollY;
    if (location.hash.startsWith('#/deal/')) {
      route();
      window.scrollTo(0, scroll);
    } else updateBoard();
    toast(saved.has(id) ? 'Saved to your shortlist' : 'Removed from your shortlist');
  } else if (button.id === 'saved-nav') {
    filters = { ...emptyFilters(), saved: !filters.saved };
    const next = filterHash(filters);
    if (location.hash === next) route(); else location.hash = next;
  } else if ('category' in button.dataset) {
    filters.category = button.dataset.category;
    document.querySelector('#category').value = filters.category;
    updateBoard();
  } else if ('signal' in button.dataset) {
    filters.signal = button.dataset.signal;
    updateBoard();
  } else if ('reset' in button.dataset) {
    filters = emptyFilters();
    history.replaceState(null, '', '#/');
    route();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    const search = document.querySelector('#search');
    if (search) { event.preventDefault(); search.focus(); }
  }
});

window.addEventListener('hashchange', route);
route();
