import { products as localProducts } from './products.js';
import { STOCK_URL } from '../api/stockUrls.js';
import { sendRequest } from '../api/ajax.js';

let items = [];
const localById = new Map(localProducts.map(p => [p.id, p]));

function normalize(product) {
  const local = localById.get(Number(product.id)) || {};
  const title = product.title || product.name || local.title || 'Товар';
  return { ...local, ...product, title, name: product.name || title,
    image: product.image || local.image || '',
    sizes: Array.isArray(product.sizes) ? product.sizes : (local.sizes || []),
    description: product.description || local.description || '',
    material: product.material || local.material || '',
    tag: product.tag ?? local.tag ?? '' };
}

export const store = {
  async load(category = '') {
    const url = category && category !== 'Все'
      ? `${STOCK_URL}?category=${encodeURIComponent(category)}` : STOCK_URL;
    const data = await sendRequest('GET', url);
    items = data.map(normalize);
    return items;
  },
  getAll: () => items,
  getById: id => items.find(p => p.id === Number(id)),
  async add(product) {
    const created = await sendRequest('POST', STOCK_URL, product);
    items.push(normalize(created));
    return normalize(created);
  },
  async update(id, product) {
    const updated = await sendRequest('PATCH', `${STOCK_URL}/${id}`, product);
    items = items.map(p => p.id === Number(id) ? normalize(updated) : p);
    return normalize(updated);
  },
  async remove(id) {
    await sendRequest('DELETE', `${STOCK_URL}/${id}`);
    items = items.filter(p => p.id !== Number(id));
  }
};
