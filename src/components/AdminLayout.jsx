import { Navigate, NavLink, Outlet, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { LogoMark } from './Icons';

const NAV_ITEMS = [
  { page: 'dashboard', path: '/admin', label: 'Tableau de bord', end: true },
  { page: 'products', path: '/admin/produits', label: 'Produits' },
  { page: 'stock', path: '/admin/stocks', label: 'Stocks' },
  { page: 'bundles', path: '/admin/packs', label: 'Packs promotionnels' },
  { page: 'orders', path: '/admin/commandes', label: 'Commandes' },
  { page: 'documents', path: '/admin/documents', label: 'Documents (BC/BL/Factures)' },
  { page: 'loyalty', path: '/admin/fidelite', label: 'Programme fidélité' },
  { page: 'reviews', path: '/admin/avis', label: 'Avis clients' },
  { page: 'users', path: '/admin/utilisateurs', label: 'Utilisateurs & rôles' },
  { page: 'stats', path: '/admin/statistiques', label: 'Statistiques' },
  { page: 'settings', path: '/admin/parametres', label: 'Paramètres' },
];

export default function AdminLayout() {
  const { staff, can, logout } = useAdminAuth();

  if (!staff) return <Navigate to="/admin/connexion" replace />;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <LogoMark color="#fff" size={28} />
          <span className="logo-word">Dunia</span>
        </div>
        <nav className="admin-nav">
          {NAV_ITEMS.filter(item => can(item.page)).map(item => (
            <NavLink key={item.page} to={item.path} end={item.end}>{item.label}</NavLink>
          ))}
        </nav>
        <Link to="/" style={{ display: 'block', marginTop: 24, color: '#D9C6EF', fontSize: '0.8rem' }}>← Retour au site</Link>
      </aside>
      <div>
        <div className="admin-main">
          <div className="admin-topbar">
            <div>
              <div style={{ fontWeight: 700 }}>{staff.name}</div>
              <div className="badge-role">{staff.role}</div>
            </div>
            <button className="btn btn-ghost" onClick={logout}>Déconnexion</button>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
