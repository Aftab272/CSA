import React from 'react';
import { Instagram, Facebook, Music2, ArrowUpRight } from 'lucide-react';

const channels = [
  { name: 'Instagram', handle: '@creativestackagency', text: 'Daily tips, project showcases and behind-the-scenes from our team.', url: 'https://www.instagram.com/creativestackagency', Icon: Instagram, gradient: 'from-pink-500 via-rose-500 to-amber-500' },
  { name: 'Facebook', handle: 'Creative Stack Agency', text: 'Agency updates, offers and useful guides for business owners.', url: 'https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/', Icon: Facebook, gradient: 'from-blue-600 to-blue-500' },
  { name: 'TikTok', handle: '@creative.stack.ag', text: 'Short videos on websites, Shopify, SEO and growing your business online.', url: 'https://www.tiktok.com/@creative.stack.ag', Icon: Music2, gradient: 'from-slate-900 to-slate-700' },
];

export default function SocialShowcase() {
  return (
    <section id="social" className="px-3.5 sm:px-6 lg:px-8 py-12 sm:py-20 bg-gray-50/70 dark:bg-primary text-gray-900 dark:text-white font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">Follow Our Work</span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display mb-3">See Us In Action, Every Day</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">We share daily tips, project work and team videos on our official channels. Follow along and see how we work before you hire us.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {channels.map(({ name, handle, text, url, Icon, gradient }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="group bg-white dark:bg-secondary rounded-3xl border border-gray-200 dark:border-white/10 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-xl transition-all">
              <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center mb-4`}><Icon className="w-6 h-6" /></span>
              <h3 className="font-extrabold text-lg flex items-center gap-1.5">{name}<ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition" /></h3>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">{handle}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
