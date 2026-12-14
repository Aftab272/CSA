import React, { useState, useEffect } from 'react';
import { Star, AlertCircle, RefreshCw, BadgeCheck, Quote } from 'lucide-react';
import type { Review } from '../data/reviews';
import { fetchVerifiedReviews } from '../lib/api';

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'C';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const loadReviews = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const data = await fetchVerifiedReviews();
      const clean = ((data || []) as Review[]).filter((r) => {
        const name = (r.name || '').trim().toLowerCase();
        const comment = (r.comment || '').trim();
        if (!name || name.includes('test') || name.startsWith('aftab')) return false;
        if (comment.length < 20) return false;
        return true;
      });
      setReviews(clean);
    } catch (err: any) {
      setReviews([]);
      setFetchError(err?.message || 'Cannot fetch reviews from server.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadReviews();
    const handler = () => void loadReviews();
    window.addEventListener('review-submitted', handler);
    return () => window.removeEventListener('review-submitted', handler);
  }, []);

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviews.length
    : 0;

  if (isLoading) {
    return (
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex gap-5 sm:gap-6 w-max animate-[reviews-marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
          {[...reviews, ...reviews].map((review, idx) => (
            <article key={`${review.id || idx}-${idx}`} className="relative w-[300px] sm:w-[360px] shrink-0 bg-white dark:bg-secondary p-6 rounded-3xl border border-gray-200 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.05)] dark:shadow-xl flex flex-col">
              <Quote className="absolute top-5 right-5 w-7 h-7 text-blue-500/15 dark:text-blue-400/20" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < (Number(review.rating) || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
                ))}
              </div>
              <p className="text-sm sm:text-[15px] text-gray-700 dark:text-gray-200 leading-relaxed flex-1">"{review.comment}"</p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100 dark:border-white/10">
                <span className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm">{initials(review.name)}</span>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-1.5 truncate">{review.name}<BadgeCheck className="w-4 h-4 shrink-0 text-blue-500" /></p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{[review.company && review.company !== 'Verified Client' ? review.company : null, review.service].filter(Boolean).join(' · ') || 'Verified Client'}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <style>{`@keyframes reviews-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>
    </div>
  );
}
