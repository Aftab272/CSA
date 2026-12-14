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
