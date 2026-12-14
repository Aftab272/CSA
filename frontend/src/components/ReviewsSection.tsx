import React from 'react';
import ReviewForm from './ReviewForm';
import Testimonials from './Testimonials';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="px-3.5 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24 bg-gray-50/70 dark:bg-primary text-gray-900 dark:text-white font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">
            Client Reviews
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display mb-3 sm:mb-4 text-gray-900 dark:text-white">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Real feedback from businesses we have worked with. Worked with us? Share your experience below.
          </p>
        </div>
        <Testimonials />
        <div className="mt-10 sm:mt-14 max-w-3xl mx-auto">
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}
