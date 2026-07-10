import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { useNotify } from '../context/NotificationContext';
import { listApprovedReviews, submitReview } from '../services/reviewsService';
import { products } from '../data/products';
import { ReviewCard, ReviewForm } from '../components/Reviews';

export default function ReviewsPage() {
  const { lang, t } = useLang();
  const notify = useNotify();
  const [reviews, setReviews] = useState([]);

  useEffect(() => { listApprovedReviews().then(setReviews); }, []);

  async function handleSubmit(payload) {
    await submitReview(payload);
    notify(
      lang === 'fr' ? 'Avis envoyé' : 'Review submitted',
      lang === 'fr' ? "Merci ! Votre avis sera visible après validation par notre équipe." : "Thanks! Your review will appear once approved by our team."
    );
  }

  return (
    <section>
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">{lang === 'fr' ? 'Avis clients' : 'Customer reviews'}</span>
          <h1>{lang === 'fr' ? 'Partagez votre expérience' : 'Share your experience'}</h1>
        </div>

        <div className="two-col" style={{ gridTemplateColumns: '1fr 1.2fr', alignItems: 'start' }}>
          <ReviewForm onSubmit={handleSubmit} productOptions={products} />

          <div>
            <h3 style={{ marginBottom: 12 }}>{lang === 'fr' ? 'Avis récents' : 'Recent reviews'}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
