import { mockDelay, mockFail } from './api';
import { products, getProductById, getSimilarProducts } from '../data/products';
import { categories } from '../data/categories';

export async function listProducts({ category, search, sort } = {}) {
  let result = [...products];
  if (category && category !== 'all') result = result.filter(p => p.cat === category);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.nameFr.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q)
    );
  }
  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  return mockDelay(result);
}

export async function getProduct(id) {
  const product = getProductById(id);
  if (!product) return mockFail('Produit introuvable');
  return mockDelay(product);
}

export async function listSimilar(product) {
  return mockDelay(getSimilarProducts(product));
}

export async function listCategories() {
  return mockDelay(categories);
}

export async function listBundles() {
  // Bundles are managed from the admin back-office (Packs promotionnels); the client
  // shop reads the same in-memory store so new packs & discounts appear immediately.
  const { sessionBundles } = await import('./adminService');
  return mockDelay(sessionBundles);
}
