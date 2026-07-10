import { useEffect, useState } from 'react';
import { getDashboardStats } from '../../services/adminService';
import { DonutChart, LineChart } from '../../components/Charts';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => { getDashboardStats().then(setStats); }, []);

  if (!stats) return null;

  const statusData = Object.entries(stats.byStatus).map(([label, value]) => ({ label, value }));

  return (
    <div>
      <div className="section-head" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Tableau de bord</h2>
      </div>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Chiffre d'affaires</div><div className="kpi-value">{stats.revenue.toLocaleString('fr-FR')} DA</div></div>
        <div className="kpi-card"><div className="kpi-label">Commandes en attente</div><div className="kpi-value">{stats.pendingOrders}</div></div>
        <div className="kpi-card"><div className="kpi-label">Alertes rupture stock</div><div className="kpi-value">{stats.lowStock}</div></div>
        <div className="kpi-card"><div className="kpi-label">Total commandes</div><div className="kpi-value">{stats.totalOrders}</div></div>
      </div>

      <div className="two-col" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 28, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Commandes par statut</h3>
          <DonutChart data={statusData} />
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Tendance du chiffre d'affaires (7 derniers jours)</h3>
          <LineChart points={stats.revenueTrend} />
        </div>
      </div>

      <h3 style={{ marginBottom: 12 }}>Produits en stock faible</h3>
      <table className="admin-table">
        <thead><tr><th>Produit</th><th>Catégorie</th><th>Stock</th></tr></thead>
        <tbody>
          {stats.topProducts.map(p => (
            <tr key={p.id}>
              <td>{p.nameFr}</td>
              <td>{p.cat}</td>
              <td style={{ color: p.stock < 20 ? 'var(--danger)' : 'inherit', fontWeight: 600 }}>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
