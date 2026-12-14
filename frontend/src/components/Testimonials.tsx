import React, { useState, useEffect } from 'react';
import { Star, AlertCircle, RefreshCw, BadgeCheck, Quote, MapPin } from 'lucide-react';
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
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="bg-white dark:bg-secondary p-6 rounded-3xl border border-gray-200 dark:border-white/10 animate-pulse">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-slate-700/60" />
              <div className="space-y-2"><div className="h-4 w-28 bg-slate-200 dark:bg-slate-700/60 rounded" /><div className="h-3 w-20 bg-slate-200 dark:bg-slate-700/60 rounded" /></div>
            </div>
            <div className="space-y-2"><div className="h-3.5 bg-slate-200 dark:bg-slate-700/60 rounded w-full" /><div className="h-3.5 bg-slate-200 dark:bg-slate-700/60 rounded w-4/5" /></div>
          </div>
        ))}
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="max-w-xl mx-auto bg-rose-500/10 border border-rose-500/30 rounded-2xl p-6 sm:p-8 text-center">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
        <h4 className="font-bold text-rose-600 dark:text-rose-400 mb-1">Cannot Fetch Reviews</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{fetchError}</p>
        <button onClick={() => void loadReviews()} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition">
          <RefreshCw size={14} /> Retry
        </button>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="max-w-xl mx-auto bg-white dark:bg-secondary p-8 rounded-3xl border border-gray-200 dark:border-white/10 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm">Client reviews will appear here soon. Be the first to share your experience below.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-8 sm:mb-10">
        <span className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-5 h-5 sm:w-6 sm:h-6 ${i < Math.round(average) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
          ))}
        </span>
        <span className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">{average.toFixed(1)} / 5.0</span>
        <span className="text-sm text-gray-500 dark:text-gray-400">from {reviews.length} {reviews.length === 1 ? 'client review' : 'client reviews'}</span>
      </div>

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
                {review.image && review.image.startsWith('http') ? (
                  <img src={review.image} alt={review.name} loading="lazy" className="w-11 h-11 shrink-0 rounded-full object-cover border-2 border-blue-500/30" />
                ) : (
                  <span className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm">{initials(review.name)}</span>
                )}
                <div className="min-w-0">
                  <p className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-1.5 truncate">{review.name}<BadgeCheck className="w-4 h-4 shrink-0 text-blue-500" /></p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate flex items-center gap-1">{review.company && review.company !== 'Verified Client' ? (<><MapPin className="w-3.5 h-3.5 shrink-0 text-blue-500" />{review.company}{review.service ? ` · ${review.service}` : ''}</>) : (review.service || 'Verified Client')}</p>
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
