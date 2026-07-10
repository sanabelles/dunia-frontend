import { mockDelay } from './api';
import { products as seedProducts } from '../data/products';
import { adminOrders } from '../data/orders';
import { staffUsers as seedStaff } from '../data/users';
import { bundles as seedBundles } from '../data/bundles';
import { getProductById } from '../data/products';

let productSeq = seedProducts.length + 1;
let staffSeq = seedStaff.length + 1;
let bundleSeq = seedBundles.length + 1;

const sessionProducts = seedProducts.map(p => ({ images: [], ...p }));
const sessionOrders = [...adminOrders];
const sessionStaff = [...seedStaff];
export const sessionBundles = [...seedBundles];

// ---------------- Dashboard ----------------
export async function getDashboardStats() {
  const pendingOrders = sessionOrders.filter(o => o.status === 'pending').length;
  const lowStock = sessionProducts.filter(p => p.stock < 20).length;
  const revenue = sessionOrders.reduce((sum, o) => sum + o.total, 0);
  const byStatus = sessionOrders.reduce((acc, o) => { acc[o.status] = (acc[o.status] || 0) + 1; return acc; }, {});
  // Last 7 "days" of mock revenue for the trend curve.
  const revenueTrend = [1200, 2100, 1800, 2600, 3100, 2400, revenue % 4000 || 1900];
  return mockDelay({
    revenue, pendingOrders, lowStock,
    totalOrders: sessionOrders.length,
    totalProducts: sessionProducts.length,
    byStatus,
    revenueTrend,
    topProducts: [...sessionProducts].sort((a, b) => a.stock - b.stock).slice(0, 5),
  });
}

// ---------------- Products ----------------
export async function adminListProducts() {
  return mockDelay(sessionProducts);
}

export async function adminUpdateStock(productId, newStock) {
  const p = sessionProducts.find(p => p.id === productId);
  if (p) p.stock = newStock;
  return mockDelay(p, 300);
}

export async function adminSaveProduct(product) {
  if (product.id) {
    const idx = sessionProducts.findIndex(p => p.id === product.id);
    if (idx >= 0) sessionProducts[idx] = { ...sessionProducts[idx], ...product };
    return mockDelay(sessionProducts[idx], 400);
  }
  const newProduct = { ...product, id: `p${productSeq++}` };
  sessionProducts.unshift(newProduct);
  return mockDelay(newProduct, 400);
}

export async function adminDeleteProduct(productId) {
  const idx = sessionProducts.findIndex(p => p.id === productId);
  if (idx >= 0) sessionProducts.splice(idx, 1);
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Bundles (promotional packs) ----------------
export async function adminListBundles() {
  return mockDelay(sessionBundles);
}

export async function adminSaveBundle({ id, nameFr, nameEn, productIds, discountPercent }) {
  const originalPrice = productIds.reduce((sum, pid) => sum + (getProductById(pid)?.price || 0), 0);
  const price = Math.round(originalPrice * (1 - discountPercent / 100));
  if (id) {
    const idx = sessionBundles.findIndex(b => b.id === id);
    if (idx >= 0) sessionBundles[idx] = { id, nameFr, nameEn, productIds, price, originalPrice };
    return mockDelay(sessionBundles[idx], 400);
  }
  const newBundle = { id: `b${bundleSeq++}`, nameFr, nameEn, productIds, price, originalPrice };
  sessionBundles.unshift(newBundle);
  return mockDelay(newBundle, 400);
}

export async function adminDeleteBundle(id) {
  const idx = sessionBundles.findIndex(b => b.id === id);
  if (idx >= 0) sessionBundles.splice(idx, 1);
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Orders ----------------
export async function adminListOrders() {
  return mockDelay(sessionOrders);
}

export async function adminUpdateOrderStatus(orderId, status) {
  const o = sessionOrders.find(o => o.id === orderId);
  if (o) o.status = status;
  return mockDelay(o, 300);
}

// ---------------- Staff / roles ----------------
export async function adminListStaff() {
  return mockDelay(sessionStaff);
}

export async function adminSaveStaff({ id, name, email, role }) {
  if (id) {
    const idx = sessionStaff.findIndex(s => s.id === id);
    if (idx >= 0) sessionStaff[idx] = { id, name, email, role };
    return mockDelay(sessionStaff[idx], 400);
  }
  const newStaff = { id: `s${staffSeq++}`, name, email, role };
  sessionStaff.push(newStaff);
  return mockDelay(newStaff, 400);
}

export async function adminDeleteStaff(id) {
  const idx = sessionStaff.findIndex(s => s.id === id);
  if (idx >= 0) sessionStaff.splice(idx, 1);
  return mockDelay({ deleted: true }, 300);
}
