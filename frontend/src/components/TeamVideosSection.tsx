import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { defaultAuthors } from '../data/blogArticles';
import { teamVideos } from '../data/teamVideos';

const embedUrl = (url: string) => {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]+)/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const tt = url.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/);
  if (tt) return `https://www.tiktok.com/embed/v2/${tt[1]}`;
  return url;
};

export default function TeamVideosSection() {
  const [active, setActive] = useState<{ name: string; url: string } | null>(null);
  return (
    <section id="team-videos" className="px-3.5 sm:px-6 lg:px-8 py-10 sm:py-14 bg-white dark:bg-[#0a0f1e] text-gray-900 dark:text-white font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">Meet The Team</span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display mb-3">Real People. Real Expertise.</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Watch short introductions from the specialists who will build, design and grow your project.</p>
        </div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="flex gap-4 sm:gap-5 w-max animate-[team-marquee_55s_linear_infinite] hover:[animation-play-state:paused]">
          {[...defaultAuthors, ...defaultAuthors].map((member, idx) => {
            const video = teamVideos[member.name];
            return (
              <div key={`${member.id}-${idx}`} className="group relative rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-secondary aspect-[3/4] w-[190px] sm:w-[220px] shrink-0">
                <img src={member.image} alt={member.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wide">{member.position}</span>
                {video ? (
                  <button onClick={() => setActive({ name: member.name, url: video })} aria-label={`Watch ${member.name} intro video`} className="absolute inset-0 flex items-center justify-center cursor-pointer">
                    <span className="w-14 h-14 rounded-full bg-blue-600/95 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition"><Play className="w-6 h-6 fill-current ml-0.5" /></span>
                  </button>
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center"><span className="w-12 h-12 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center"><Play className="w-5 h-5 fill-current ml-0.5" /></span></span>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white pointer-events-none">
                  <h3 className="font-bold text-sm sm:text-base leading-tight">{member.name}</h3>
                  <p className="text-[11px] sm:text-xs text-white/85">{video ? 'Watch intro video' : 'Member of CSA'}</p>
                </div>
              </div>
            );
          })}
          </div>
          <style>{`@keyframes team-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
        </div>
      </div>
      {active && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="relative w-full max-w-[420px] aspect-[9/16] max-h-[92vh] bg-black rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActive(null)} aria-label="Close video" className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"><X className="w-5 h-5" /></button>
            {active.url.endsWith('.mp4') ? (
              <video src={active.url} controls autoPlay className="w-full h-full" />
            ) : (
              <iframe src={embedUrl(active.url)} title={`${active.name} intro video`} className="w-full h-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
