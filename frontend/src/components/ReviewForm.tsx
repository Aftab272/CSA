import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Upload, Send, CheckCircle, Loader2 } from 'lucide-react';
import { submitReview } from '../lib/api';

export default function ReviewForm() {
  const [name, setName] = useState('');
  const [service, setService] = useState('Web Development');
  const [location, setLocation] = useState('');
  const [countries, setCountries] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [country, setCountry] = useState('');
  const [stateName, setStateName] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    fetch('https://countriesnow.space/api/v0.1/countries/positions')
      .then((r) => r.json())
      .then((d) => setCountries((d.data || []).map((c: any) => c.name).sort()))
      .catch(() => setCountries([]));
  }, []);

  const pickCountry = async (value: string) => {
    setCountry(value); setStateName(''); setCity(''); setStates([]); setCities([]);
    setLocation(value);
    if (!value) return;
    try {
      const r = await fetch('https://countriesnow.space/api/v0.1/countries/states', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country: value }) });
      const d = await r.json();
      setStates((d.data?.states || []).map((x: any) => x.name).sort());
    } catch { setStates([]); }
  };

  const pickState = async (value: string) => {
    setStateName(value); setCity(''); setCities([]);
    setLocation([value, country].filter(Boolean).join(', '));
    if (!value) return;
    try {
      const r = await fetch('https://countriesnow.space/api/v0.1/countries/state/cities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country, state: value }) });
      const d = await r.json();
      setCities((d.data || []).sort());
    } catch { setCities([]); }
  };

  const pickCity = (value: string) => {
    setCity(value);
    setLocation([value, stateName, country].filter(Boolean).join(', '));
  };
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      alert("Please fill in your name and feedback comment.");
      return;
    }
    setIsSubmitting(true);

    try {
      let finalImageUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120'; // Default avatar

      if (imageFile) {
        try {
          const formData = new FormData();
          formData.append('file', imageFile);
          
          const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'csa_reviews_preset';
          const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'z6sk8xam';
          
          formData.append('upload_preset', preset);
          const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
            method: 'POST',
            body: formData,
          });
          const data = await res.json();
          if (data.secure_url) {
            finalImageUrl = data.secure_url;
          } else {
            console.warn("Cloudinary upload issue, proceeding with avatar:", data.error?.message);
          }
        } catch (err: any) {
          console.warn("Cloudinary fetch error, proceeding with avatar:", err);
        }
      }

      // Review data secure backend API ke zariye submit karein
      await submitReview({
        name: name.trim(),
        company: location.trim() || 'Verified Client',
        image: finalImageUrl,
        service,
        rating,
        comment: comment.trim(),
      });
      
      setIsSubmitted(true);
      window.dispatchEvent(new CustomEvent('review-submitted'));
    } catch (error: any) {
      console.error("Error adding review: ", error);
      alert(`Error submitting review: ${error.message || 'Please try again.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setService('Web Development');
    setLocation(''); setCountry(''); setStateName(''); setCity(''); setStates([]); setCities([]);
    setComment('');
    setRating(5);
    setImageFile(null);
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white dark:bg-secondary p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-2xl relative min-h-[420px] transition-colors duration-300">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold font-display mb-6 sm:mb-8 text-center text-gray-900 dark:text-white">Share Your Experience</h3>
            <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-1.5 sm:mb-2">Your Name *</label>
                <input 
                  type="text" 
                  placeholder="e.g. Muhammad Ali" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 sm:p-4 text-xs sm:text-sm bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" 
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-1.5 sm:mb-2">Your Location</label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  <select value={country} onChange={(e) => void pickCountry(e.target.value)} className="w-full p-3 sm:p-3.5 text-xs sm:text-sm bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
                    <option value="">Select Country</option>
                    {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={stateName} onChange={(e) => void pickState(e.target.value)} disabled={!country || states.length === 0} className="w-full p-3 sm:p-3.5 text-xs sm:text-sm bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition disabled:opacity-50">
                    <option value="">Select State / Province</option>
                    {states.map((x) => <option key={x} value={x}>{x}</option>)}
                  </select>
                  <select value={city} onChange={(e) => pickCity(e.target.value)} disabled={!stateName || cities.length === 0} className="w-full p-3 sm:p-3.5 text-xs sm:text-sm bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition disabled:opacity-50">
                    <option value="">Select City</option>
                    {cities.map((x) => <option key={x} value={x}>{x}</option>)}
                  </select>
                </div>
                {location && <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Selected: {location}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2">Service Used *</label>
                <select 
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full p-4 bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition"
                >
                  <option>Web Development</option>
                  <option>WordPress Development</option>
                  <option>Shopify Store Development</option>
                  <option>Graphic Design</option>
                  <option>UI/UX Design</option>
                  <option>Digital Marketing</option>
                  <option>SEO</option>
                  <option>Content Writing</option>
                  <option>MS Office & Documentation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2">Profile Image (Optional)</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  className="w-full p-4 bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 dark:file:bg-accent/10 dark:file:text-accent hover:file:bg-blue-100" 
                />
              </div>

              <div className="flex items-center justify-between border-t border-b border-gray-200 dark:border-white/5 py-3">
                <span className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`cursor-pointer transition-all duration-200 ${star <= rating ? 'text-yellow-400 fill-current scale-110' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400/60'}`} 
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2">Your Feedback *</label>
                <textarea 
                  placeholder="Tell us what you liked about our agency..." 
                  rows={4} 
                  required 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full p-4 bg-gray-50 dark:bg-primary border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition"
                ></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full p-4 bg-blue-600 dark:bg-accent text-white dark:text-primary font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-700 dark:hover:bg-blue-400 transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                <span>{isSubmitting ? 'Submitting...' : 'Submit Review'}</span>
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center space-y-6 py-12 absolute inset-0 p-8"
          >
            <div className="w-16 h-16 bg-blue-100 dark:bg-accent/10 rounded-full flex items-center justify-center text-blue-600 dark:text-accent animate-bounce">
              <CheckCircle size={36} />
            </div>
            <h3 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Review Submitted!</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm max-w-sm">
              Thank you, <strong className="text-blue-600 dark:text-accent">{name}</strong>! Your review has been submitted and added to the testimonial carousel. We highly value your feedback.
            </p>
            <button 
              onClick={handleReset}
              className="px-6 py-2 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-semibold rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition mt-4"
            >
              Write Another Review
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
