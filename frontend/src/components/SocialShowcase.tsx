import React from 'react';
import { Instagram, Facebook, Music2, Youtube, Twitter, AtSign, Ghost, MessageCircle, ArrowUpRight } from 'lucide-react';

const channels = [
  { name: 'Instagram', handle: '@creativestackagency', url: 'https://www.instagram.com/creativestackagency', Icon: Instagram, gradient: 'from-pink-500 via-rose-500 to-amber-500' },
  { name: 'Facebook', handle: 'Creative Stack Agency', url: 'https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/', Icon: Facebook, gradient: 'from-blue-600 to-blue-500' },
  { name: 'TikTok', handle: '@creative.stack.ag', url: 'https://www.tiktok.com/@creative.stack.ag', Icon: Music2, gradient: 'from-slate-900 to-slate-700' },
  { name: 'YouTube', handle: 'Creative Stack Agency', url: '', Icon: Youtube, gradient: 'from-red-600 to-red-500' },
  { name: 'Snapchat', handle: 'Creative Stack Agency', url: '', Icon: Ghost, gradient: 'from-yellow-400 to-amber-500' },
  { name: 'Twitter / X', handle: 'Creative Stack Agency', url: '', Icon: Twitter, gradient: 'from-slate-800 to-black' },
  { name: 'Threads', handle: '@creativestackagency', url: 'https://www.threads.net/@creativestackagency', Icon: AtSign, gradient: 'from-neutral-900 to-neutral-700' },
  { name: 'WhatsApp', handle: '+92 302 7434569', url: 'https://wa.me/923027434569', Icon: MessageCircle, gradient: 'from-emerald-500 to-green-600' },
];

export default function SocialShowcase() {
  return (
    <section id="social" className="px-3.5 sm:px-6 lg:px-8 py-10 sm:py-14 bg-gray-50/70 dark:bg-primary text-gray-900 dark:text-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">Follow Our Work</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display mb-3">See Us In Action, Every Day</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Daily tips, project work and team videos on our official channels.</p>
        </div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="flex gap-4 sm:gap-5 w-max animate-[social-marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
            {[...channels, ...channels].map(({ name, handle, url, Icon, gradient }, idx) => {
              const inner = (
                <>
                  <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center mb-3`}><Icon className="w-6 h-6" /></span>
                  <h3 className="font-extrabold text-base flex items-center gap-1.5">{name}{url && <ArrowUpRight className="w-4 h-4 text-gray-400" />}</h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{handle}</p>
                </>
              );
              const cls = 'w-[200px] sm:w-[220px] shrink-0 bg-white dark:bg-secondary rounded-3xl border border-gray-200 dark:border-white/10 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)]';
              return url ? (
                <a key={`${name}-${idx}`} href={url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:shadow-xl transition-shadow`}>{inner}</a>
              ) : (
                <div key={`${name}-${idx}`} className={cls}>{inner}</div>
              );
            })}
          </div>
          <style>{`@keyframes social-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
        </div>
      </div>
    </section>
  );
}
