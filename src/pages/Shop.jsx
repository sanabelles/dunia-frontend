import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { listProducts, listCategories } from '../services/productsService';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const { lang, t } = useLang();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { listCategories().then(setCategories); }, []);

  useEffect(() => {
    setLoading(true);
    listProducts({ category: filter, search, sort }).then(list => {
      setProducts(list);
      setLoading(false);
    });
  }, [filter, search, sort]);

  return (
    <section>
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">{t('navShop')}</span>
          <h1>{t('selectionTitle')}</h1>
        </div>

        <div className="two-col" style={{ marginBottom: 24 }}>
          <div className="form-row">
            <label>{t('search')}</label>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'fr' ? 'Rechercher un produit...' : 'Search a product...'} />
          </div>
          <div className="form-row">
            <label>{lang === 'fr' ? 'Trier par prix' : 'Sort by price'}</label>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="">{lang === 'fr' ? 'Pertinence' : 'Relevance'}</option>
              <option value="price_asc">{lang === 'fr' ? 'Prix croissant' : 'Price: low to high'}</option>
              <option value="price_desc">{lang === 'fr' ? 'Prix décroissant' : 'Price: high to low'}</option>
            </select>
          </div>
        </div>

        <div className="filter-row">
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>{t('all')}</button>
          {categories.map(c => (
            <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
              {lang === 'fr' ? c.nameFr : c.nameEn}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ color: 'var(--muted)' }}>{lang === 'fr' ? 'Chargement...' : 'Loading...'}</p>
        ) : products.length === 0 ? (
          <div className="empty-state">{lang === 'fr' ? 'Aucun produit trouvé.' : 'No products found.'}</div>
        ) : (
          <div className="prod-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
