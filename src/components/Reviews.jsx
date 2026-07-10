import { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { StarIcon } from './Icons';

export function StarRating({ value, onChange, readOnly = false }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n} type="button" disabled={readOnly}
          onClick={() => onChange?.(n)}
          aria-label={`${n} étoiles`}
          style={{
            background: 'none', border: 'none', cursor: readOnly ? 'default' : 'pointer',
            color: n <= value ? '#E0A526' : 'var(--line)', width: 20, padding: 0,
          }}
        >
          <StarIcon />
        </button>
      ))}
    </div>
  );
}

export function ReviewCard({ review }) {
  return (
    <div className="card" style={{ minWidth: 260, maxWidth: 280, flexShrink: 0 }}>
      <StarRating value={review.rating} readOnly />
      <p style={{ fontSize: '0.88rem', color: 'var(--ink)', margin: '10px 0' }}>&ldquo;{review.comment}&rdquo;</p>
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>{review.author}</div>
      <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{review.date}</div>
    </div>
  );
}

export function ReviewForm({ onSubmit, productOptions = [] }) {
  const { lang, t } = useLang();
  const [author, setAuthor] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [productId, setProductId] = useState('');
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit({ author, authorEmail, rating, productId: productId || null, comment });
    setDone(true);
    setComment('');
  }

  if (done) {
    return (
      <div className="alert success">
        {lang === 'fr'
          ? "Merci pour votre avis ! Il sera visible après validation par notre équipe."
          : "Thanks for your review! It will be visible once approved by our team."}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="form-row">
        <label>{lang === 'fr' ? 'Votre note' : 'Your rating'}</label>
        <StarRating value={rating} onChange={setRating} />
      </div>
      <div className="two-col">
        <div className="form-row">
          <label>{t('fullName')}</label>
          <input required value={author} onChange={e => setAuthor(e.target.value)} />
        </div>
        <div className="form-row">
          <label>{t('email')}</label>
          <input type="email" required value={authorEmail} onChange={e => setAuthorEmail(e.target.value)} />
        </div>
      </div>
      {productOptions.length > 0 && (
        <div className="form-row">
          <label>{lang === 'fr' ? 'Produit concerné (optionnel)' : 'Related product (optional)'}</label>
          <select value={productId} onChange={e => setProductId(e.target.value)}>
            <option value="">{lang === 'fr' ? 'Avis général sur Dunia' : 'General review about Dunia'}</option>
            {productOptions.map(p => (
              <option key={p.id} value={p.id}>{lang === 'fr' ? p.nameFr : p.nameEn}</option>
            ))}
          </select>
        </div>
      )}
      <div className="form-row">
        <label>{lang === 'fr' ? 'Votre commentaire' : 'Your comment'}</label>
        <textarea required rows={4} value={comment} onChange={e => setComment(e.target.value)} />
      </div>
      <button className="btn btn-primary" type="submit">{lang === 'fr' ? 'Publier mon avis' : 'Post my review'}</button>
    </form>
  );
}
