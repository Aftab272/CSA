/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

if (!fs.existsSync(distDir)) {
  console.error('Dist directory does not exist:', distDir);
  process.exit(1);
}

const indexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error('index.html not found in dist:', indexPath);
  process.exit(1);
}

const indexContent = fs.readFileSync(indexPath, 'utf-8');

// 1. Create 404.html for Vercel SPA routing fallback
fs.writeFileSync(path.join(distDir, '404.html'), indexContent, 'utf-8');
console.log('✓ Created dist/404.html (Vercel SPA fallback)');

// 2. Pre-generate physical folders with index.html for instant 200 OK static delivery
const routes = [
  'admin',
  'admin/login',
  'admin/projects',
  'admin/inquiries',
  'admin/services',
  'admin/team',
  'admin/courses',
  'admin/site',
  'admin/blog',
  'about',
  'services',
  'projects',
  'team',
  'courses',
  'contact',
  'blog',
  // Published blog articles (keep in sync with backend initialPosts and
  // public/sitemap.xml). Without a physical entrypoint, Vercel serves a
  // hard 404 for direct visits, refreshes, shares, and crawler fetches
  // of /blog/<slug>, even though in-app navigation works.
  'blog/complete-web-development-roadmap-for-beginners-2026',
  'blog/frontend-vs-backend-development-engineering-guide',
  'blog/mastering-modern-react-nextjs-architecture',
  'blog/nodejs-express-api-security-hardening-techniques',
  'blog/technical-seo-core-web-vitals-speed-optimization',
  'blog/automated-cicd-pipelines-cloud-deployments-guide',
  'blog/modern-ui-ux-design-systems-guide',
  'blog/freelance-developer-blueprint-landing-high-ticket-clients',
  'blog/typescript-best-practices-strict-typing-generics',
  'blog/database-design-postgresql-indexing-query-tuning',
  'blog/docker-containerization-full-stack-developers-guide',
  'blog/headless-shopify-nextjs-ecommerce-architecture',
  'blog/css-architecture-tailwind-vs-css-modules',
  'blog/securing-authentication-jwts-refresh-tokens-httponly-cookies',
  'blog/wordpress-speed-optimization-caching-database-cdn',
  'blog/git-github-team-collaboration-branching-pr-reviews',
  'blog/microservices-vs-monoliths-practical-architecture-guide',
  'blog/web-accessibility-wcag-compliance-guide',
  'blog/mongodb-aggregation-pipeline-analytics-queries',
  'blog/organic-content-strategy-schema-markup-seo',
  'blog/asynchronous-javascript-deep-dive-event-loop',
  'blog/mobile-first-responsive-design-container-queries',
  'blog/choose-right-technology-stack-business-website',
  'blog/mern-stack-explained-when-it-fits',
  'blog/rest-api-design-basics-business-owners',
  'blog/website-maintenance-checklist-monthly-tasks',
  'blog/wordpress-vs-custom-website-comparison',
  'blog/speed-up-slow-wordpress-website',
  'blog/wordpress-security-essentials-small-business',
  'blog/business-website-wordpress-step-by-step',
  'blog/shopify-store-setup-checklist-new-sellers',
  'blog/shopify-product-descriptions-that-convert',
  'blog/shopify-vs-woocommerce-which-suits-store',
  'blog/reducing-cart-abandonment-online-store',
  'blog/starting-etsy-shop-beginner-guide',
  'blog/etsy-seo-titles-tags-attributes',
  'blog/product-photography-tips-online-sellers',
  'blog/graphic-design-basics-small-business-brands',
  'blog/logo-design-process-brief-to-final',
  'blog/social-media-design-on-brand',
  'blog/digital-marketing-small-business-start',
  'blog/social-media-content-calendar-weekly-system',
  'blog/whatsapp-marketing-basics-local-business',
  'blog/email-marketing-fundamentals-beginners',
  'blog/seo-basics-how-google-ranks-pages',
  'blog/local-seo-guide-one-city-business',
  'blog/keyword-research-without-expensive-tools',
  'blog/blogging-for-business-articles-enquiries',
  'blog/content-writing-service-pages-that-sell',
  'blog/write-professional-business-proposal',
  'blog/ms-excel-tips-small-business-records',
  'blog/professional-documents-ms-word-formatting',
  'blog/powerpoint-presentations-hold-attention',
  'blog/ui-vs-ux-business-owners',
  'blog/mobile-first-design-why-it-matters',
  'blog/landing-page-design-visitors-into-leads',
  'blog/cloud-hosting-basics-growing-websites',
  'blog/cicd-explained-plain-language',
  'blog/choosing-domain-name-hosting-business',
  'blog/business-website-cost-factors-explained',
  'terms',
  'offline',
  'privacy-policy',
  'terms-and-conditions',
  'cookie-policy',
  'refund-policy',
  'cancellation-policy',
  'copyright-policy',
  'acceptable-use-policy',
  'disclaimer',
  'snapreel/privacy-policy',
  'snapreel/terms',
  'snapreel/community-guidelines',
  'snapreel/account-deletion',
  'snapreel/delete-account',
];

routes.forEach((route) => {
  const routeDir = path.join(distDir, route);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }
  fs.writeFileSync(path.join(routeDir, 'index.html'), indexContent, 'utf-8');
});

console.log(`✓ Pre-generated static index.html entrypoints for ${routes.length} SPA routes:`);
console.log(routes.map(r => `  - /${r}`).join('\n'));
