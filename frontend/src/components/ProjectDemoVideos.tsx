import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

const demoVideos = [
  {
    title: 'FitBook',
    subtitle: 'Fitness Class Booking System',
    video: '/videos/projects/fitbook.mp4',
    poster: '/images/projects/fitbook.jpg',
  },
  {
    title: 'ForgeFit Planner',
    subtitle: 'Personalized Workout Generator',
    video: '/videos/projects/forgefit-planner.mp4',
    poster: '/images/projects/forgefit-planner.jpg',
  },
  {
    title: 'FitPoints',
    subtitle: 'Gym Gamification & Leaderboards',
    video: '/videos/projects/fitpoints.mp4',
    poster: '/images/projects/fitpoints.jpg',
  },
  {
    title: 'Smart Gym',
    subtitle: 'Gym Management System',
    video: '/videos/projects/smart-gym.mp4',
    poster: '/images/projects/smart-gym.jpg',
  },
];

export default function ProjectDemoVideos() {
  const [active, setActive] = useState<(typeof demoVideos)[number] | null>(null);

  return (
    <section className="relative py-12 sm:py-16 px-3.5 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <span className="px-3.5 py-1 rounded-full bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-cyan-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-blue-500/20 dark:border-blue-500/30 inline-block">
            Watch Our Work in Action
          </span>
          <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight">
            Project Demo Videos
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Real product walkthroughs from our recent projects. Tap any video to watch the complete demo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {demoVideos.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(item)}
              className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-slate-900/80 border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer min-w-0"
              aria-label={`Play ${item.title} demo video`}
            >
              <span className="relative block aspect-video overflow-hidden">
                <img
                  src={item.poster}
                  alt={`${item.title} demo video preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/95 text-blue-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play size={20} className="ml-0.5" fill="currentColor" />
                  </span>
                </span>
              </span>
              <span className="block p-4">
                <span className="block font-bold text-gray-900 dark:text-white font-display">{item.title}</span>
                <span className="block text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">{item.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} demo video`}
          onClick={() => setActive(null)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <h3 className="text-white font-bold font-display text-lg sm:text-xl truncate">{active.title}</h3>
                <p className="text-white/70 text-xs sm:text-sm truncate">{active.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close video"
                className="shrink-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <video
              key={active.video}
              src={active.video}
              poster={active.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full aspect-video rounded-2xl bg-black shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
