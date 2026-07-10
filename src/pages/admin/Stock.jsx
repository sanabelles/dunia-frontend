import { useEffect, useState } from 'react';
import { adminListProducts, adminUpdateStock } from '../../services/adminService';

export default function AdminStock() {
  const [products, setProducts] = useState([]);

  useEffect(() => { adminListProducts().then(setProducts); }, []);

  async function handleChange(id, value) {
    const stock = Math.max(0, Number(value) || 0);
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock } : p));
    await adminUpdateStock(id, stock);
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Gestion des stocks</h2>
      <table className="admin-table">
        <thead><tr><th>Produit</th><th>Stock actuel</th><th>Alerte</th><th>Ajuster</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.nameFr}</td>
              <td style={{ fontWeight: 600 }}>{p.stock}</td>
              <td>{p.stock < 20 ? <span className="status-pill cancelled">Rupture proche</span> : <span className="status-pill delivered">OK</span>}</td>
              <td>
                <input
                  type="number" min="0" defaultValue={p.stock}
                  style={{ width: 90, padding: '6px 10px', border: '1px solid var(--line)', borderRadius: 8 }}
                  onBlur={e => handleChange(p.id, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
