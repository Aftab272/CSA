/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProgressBar from './components/ProgressBar';
import Hero from './components/Hero';
import Services from './components/Services';
import Courses from './components/Courses';
import About from './components/About';
import ReviewsSection from './components/ReviewsSection';
import TeamVideosSection from './components/TeamVideosSection';
import SocialShowcase from './components/SocialShowcase';
import Footer from './components/Footer';
import Projects from './components/Projects';
import ProjectDemoVideos from './components/ProjectDemoVideos';
import FloatingContact from './components/FloatingContact';
import ScrollToTop from './components/ScrollToTop';
import { Helmet } from 'react-helmet-async';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Analytics from './components/Analytics';
import CustomCursor from './components/CustomCursor';
import CookieConsentBanner from './components/CookieConsentBanner';
import NewYearCelebrationOverlay from './components/NewYearCelebrationOverlay';
import { Rocket, Sparkles, ShieldCheck, Zap, ArrowRight, Code2, CheckCircle2 } from 'lucide-react';


import { BrowserRouter as Router, Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
// Route-level code splitting: pages load on demand instead of in the first bundle.
const BlogHome = lazy(() => import('./pages/BlogHome'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/legal/TermsAndConditions'));
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer'));
const CookiePolicy = lazy(() => import('./pages/legal/CookiePolicy'));
const RefundPolicy = lazy(() => import('./pages/legal/RefundPolicy'));
const CancellationPolicy = lazy(() => import('./pages/legal/CancellationPolicy'));
const CopyrightPolicy = lazy(() => import('./pages/legal/CopyrightPolicy'));
const AcceptableUsePolicy = lazy(() => import('./pages/legal/AcceptableUsePolicy'));
const SnapReelPrivacyPolicy = lazy(() => import('./pages/legal/SnapReelLegal').then(m => ({ default: m.SnapReelPrivacyPolicy })));
const SnapReelTerms = lazy(() => import('./pages/legal/SnapReelLegal').then(m => ({ default: m.SnapReelTerms })));
const SnapReelCommunityGuidelines = lazy(() => import('./pages/legal/SnapReelLegal').then(m => ({ default: m.SnapReelCommunityGuidelines })));
const SnapReelAccountDeletion = lazy(() => import('./pages/legal/SnapReelLegal').then(m => ({ default: m.SnapReelAccountDeletion })));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const OfflinePage = lazy(() => import('./pages/OfflinePage'));
import { useNetworkStatus } from './components/OfflineNoticeBanner';
import ErrorBoundary from './components/ErrorBoundary';
import { WifiOff } from 'lucide-react';

function RouteScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function AppContent() {
  const { footerData, seoData } = useAdmin();
  const isOnline = useNetworkStatus();

  return (
      <div className="min-h-screen bg-primary text-gray-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        <NewYearCelebrationOverlay />
        <CustomCursor />
        {/* Dynamic Animated Background Mesh */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/5 dark:bg-blue-600/10 blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      <Helmet>
        <title>{seoData.siteTitle}</title>
        <meta name="description" content={seoData.metaDescription} />
        <link rel="canonical" href="https://www.creativestackagency.dev/" />
        <link rel="icon" type="image/svg+xml" href="/logo-white.svg?v=white4" />
        <link rel="icon" type="image/png" href="/favicon-32x32.png?v=white4" />
        <link rel="shortcut icon" href="/favicon.ico?v=white4" />
        <meta property="og:title" content={seoData.siteTitle} />
        <meta property="og:description" content={seoData.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.creativestackagency.dev/" />
        <meta property="og:site_name" content="Creative Stack Agency" />
        <meta property="og:image" content="https://www.creativestackagency.dev/logo.png" />
        <meta name="twitter:image" content="https://www.creativestackagency.dev/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.siteTitle} />
        <meta name="twitter:description" content={seoData.metaDescription} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Creative Stack Agency",
            "url": "https://www.creativestackagency.dev/",
            "logo": "https://www.creativestackagency.dev/logo.png",
            "sameAs": [
              "https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/",
              "https://www.instagram.com/creativestackagency",
              "https://www.tiktok.com/@creative.stack.ag",
              "https://www.linkedin.com/in/m-aftab-akram-3a297b407",
              "https://github.com/Aftab272"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": footerData.contactInfo.phone && !footerData.contactInfo.phone.includes("000-0000") ? footerData.contactInfo.phone : "+92 302 7434569",
              "contactType": "customer service"
            }
          })}
        </script>
      </Helmet>
      <Analytics />
      
      <ProgressBar />
      <ScrollToTop />
      <Navbar />
      <Hero />
      {/* Offline Mode Alert Box on Home Page */}
      {!isOnline && (
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 my-4 sm:my-6">
          <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 bg-gradient-to-r from-amber-500/10 via-amber-600/10 to-rose-500/10 border-2 border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg backdrop-blur-xl">
            <div className="flex items-center gap-3.5 text-left">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-500 shrink-0">
                <WifiOff className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-amber-600 dark:text-amber-400 text-sm sm:text-base">
                  Offline Mode Active
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                  You are browsing cached pages. Direct phone &amp; WhatsApp inquiries remain available: <strong className="text-gray-900 dark:text-white">+92 319 4642953</strong>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
              <a
                href="https://wa.me/923194642953"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial text-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition cursor-pointer"
              >
                WhatsApp Helpline
              </a>
              <Link
                to="/offline"
                className="flex-1 md:flex-initial text-center px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15 text-gray-900 dark:text-white font-bold text-xs border border-gray-300 dark:border-white/20 transition"
              >
                Offline Center
              </Link>
            </div>
          </div>
        </div>
      )}
      <Services limit={3} showExploreLink={true} />
      <About />
      <Projects limit={3} showExploreLink={true} />
      <ProjectDemoVideos />
      <Courses limit={3} showExploreLink={true} />
      <TeamVideosSection />
      <SocialShowcase />
      <ReviewsSection />

      {/* High-Impact Project Consultation CTA Banner */}
      <section className="relative py-12 sm:py-20 px-3.5 sm:px-6 lg:px-8 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto relative rounded-2xl sm:rounded-3xl overflow-hidden p-5 sm:p-10 lg:p-14 bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-white dark:from-blue-950/70 dark:via-indigo-950/60 dark:to-[#0c1222] border border-blue-200/80 dark:border-blue-500/30 backdrop-blur-xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-colors duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Subtext & Action Buttons */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <span className="px-3.5 py-1 rounded-full bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-cyan-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-blue-500/20 dark:border-blue-500/30 inline-block">
                Let's Build Something Great
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight">
                Ready to Turn Your Vision Into Reality?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Whether you need a high-performance web platform, modern mobile application, or tailored tech mentorship, our squad is ready to deliver.
              </p>
              <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start w-full max-w-md mx-auto lg:mx-0">
                <a
                  href="/contact"
                  className="w-full sm:w-auto py-3.5 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href="/team"
                  className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <span>Meet Our Experts</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* Right Column: Dynamic Tech & Stats Icon Showcase */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="w-full relative max-w-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl transform -rotate-2"></div>
                
                <div className="relative bg-white/80 dark:bg-slate-900/80 border border-blue-200 dark:border-white/10 rounded-3xl p-6 sm:p-7 shadow-xl dark:shadow-2xl backdrop-blur-md space-y-4">
                  {/* Top Header Badge */}
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                        <Rocket size={24} className="animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white font-display">Creative Stack Agency</h4>
                        <p className="text-xs text-blue-600 dark:text-cyan-400 font-semibold">Agile Engineering Squad</p>
                      </div>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  </div>

                  {/* Feature Badges Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-2xl bg-blue-50 dark:bg-white/5 border border-blue-100 dark:border-white/5 space-y-1">
                      <div className="flex items-center gap-1.5 text-blue-600 dark:text-cyan-400">
                        <Zap size={15} />
                        <span className="text-[11px] font-extrabold uppercase">Turnaround</span>
                      </div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">2-4 Weeks Fast Track</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/5 space-y-1">
                      <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                        <ShieldCheck size={15} />
                        <span className="text-[11px] font-extrabold uppercase">Quality</span>
                      </div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">Enterprise Standards</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-purple-50 dark:bg-white/5 border border-purple-100 dark:border-white/5 space-y-1">
                      <div className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400">
                        <Code2 size={15} />
                        <span className="text-[11px] font-extrabold uppercase">Tech Stack</span>
                      </div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">React 19 &amp; Cloud Native</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-white/5 border border-emerald-100 dark:border-white/5 space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <Sparkles size={15} />
                        <span className="text-[11px] font-extrabold uppercase">Rating</span>
                      </div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">Client-focused delivery</p>
                    </div>
                  </div>

                  {/* Guaranteed Metrics Footer */}
                  <div className="pt-2 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 size={13} className="text-emerald-500" />
                      Clear timelines & updates
                    </span>
                    <span>PKR / USD Flexible</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingContact />
      </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AdminProvider>
        <BlogProvider>
          <Router>
            <RouteScrollReset />
            <CookieConsentBanner />
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<AppContent />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin/login/*" element={<AdminDashboardPage />} />
              <Route path="/admin/*" element={<AdminDashboardPage />} />
              <Route path="/blog" element={<BlogHome />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/offline" element={<OfflinePage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/cancellation-policy" element={<CancellationPolicy />} />
              <Route path="/copyright-policy" element={<CopyrightPolicy />} />
              <Route path="/acceptable-use-policy" element={<AcceptableUsePolicy />} />
              <Route path="/snapreel/privacy-policy" element={<SnapReelPrivacyPolicy />} />
              <Route path="/snapreel/terms" element={<SnapReelTerms />} />
              <Route path="/snapreel/community-guidelines" element={<SnapReelCommunityGuidelines />} />
              <Route path="/snapreel/account-deletion" element={<SnapReelAccountDeletion />} />
              <Route path="/snapreel/delete-account" element={<Navigate to="/snapreel/account-deletion" replace />} />
              {/* Catch-all 404 Route for SEO & AdSense compliance */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            </Suspense>
          </Router>
        </BlogProvider>
      </AdminProvider>
    </ErrorBoundary>
  );
}
