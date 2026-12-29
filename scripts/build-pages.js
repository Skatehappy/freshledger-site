import fs from 'fs';
import path from 'path';
import { SITE_CONFIG } from './data/config.js';
import { COMPETITORS } from './data/competitors.js';
import { BUSINESS_TYPES } from './data/business-types.js';
import { FEATURES } from './data/features.js';
import { renderHomepage } from './templates/homepage-template.js';
import { renderComparison } from './templates/comparison-template.js';
import { renderBusinessType } from './templates/business-type-template.js';
import { renderFeature } from './templates/feature-template.js';
import { renderAccountants } from './templates/accountants-template.js';
import { renderPricing } from './templates/pricing-template.js';
import { renderAccountantDownload } from './templates/accountant-download-template.js';
import { renderAbout } from './templates/about-template.js';
import { renderFeaturesOverview } from './templates/features-overview-template.js';
import { renderLicense } from './templates/license-template.js';

const PUBLIC_DIR = 'public';
const GENERATED_DIR = path.join('scripts', 'data', 'generated');

function writePage(dir, html) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

function readGenerated(category, slug) {
  const p = path.join(GENERATED_DIR, category, `${slug}.json`);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

const stats = { homepage: 0, comparison: 0, businessType: 0, feature: 0, utility: 0, missing: 0 };
const missing = [];

writePage(PUBLIC_DIR, renderHomepage());
stats.homepage++;

writePage(path.join(PUBLIC_DIR, 'pricing'), renderPricing());
writePage(path.join(PUBLIC_DIR, 'about'), renderAbout());
writePage(path.join(PUBLIC_DIR, 'accountants'), renderAccountants());
writePage(path.join(PUBLIC_DIR, 'features'), renderFeaturesOverview());
writePage(path.join(PUBLIC_DIR, 'accountant-download'), renderAccountantDownload());
writePage(path.join(PUBLIC_DIR, 'license'), renderLicense());
stats.utility = 6;

for (const c of COMPETITORS) {
  const content = readGenerated('vs', c.slug);
  if (!content) { missing.push(`vs/${c.slug}`); stats.missing++; continue; }
  writePage(path.join(PUBLIC_DIR, 'vs', c.slug), renderComparison(c, content));
  stats.comparison++;
}

for (const bt of BUSINESS_TYPES) {
  const content = readGenerated('for', bt.slug);
  if (!content) { missing.push(`for/${bt.slug}`); stats.missing++; continue; }
  writePage(path.join(PUBLIC_DIR, 'for', bt.slug), renderBusinessType(bt, content));
  stats.businessType++;
}

for (const f of FEATURES) {
  const content = readGenerated('features', f.slug);
  if (!content) { missing.push(`features/${f.slug}`); stats.missing++; continue; }
  writePage(path.join(PUBLIC_DIR, 'features', f.slug), renderFeature(f, content));
  stats.feature++;
}

const urls = [
  `<url><loc>https://${SITE_CONFIG.domain}/</loc><priority>1.0</priority><changefreq>weekly</changefreq></url>`,
  `<url><loc>https://${SITE_CONFIG.domain}/pricing</loc><priority>0.9</priority><changefreq>monthly</changefreq></url>`,
  `<url><loc>https://${SITE_CONFIG.domain}/accountants</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>`,
  `<url><loc>https://${SITE_CONFIG.domain}/about</loc><priority>0.5</priority><changefreq>monthly</changefreq></url>`,
  `<url><loc>https://${SITE_CONFIG.domain}/license</loc><priority>0.3</priority><changefreq>yearly</changefreq></url>`,
  `<url><loc>https://${SITE_CONFIG.domain}/features</loc><priority>0.9</priority><changefreq>monthly</changefreq></url>`,
  ...COMPETITORS.map(c => fs.existsSync(path.join(PUBLIC_DIR, 'vs', c.slug, 'index.html')) ? `<url><loc>https://${SITE_CONFIG.domain}/vs/${c.slug}</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>` : null),
  ...BUSINESS_TYPES.map(b => fs.existsSync(path.join(PUBLIC_DIR, 'for', b.slug, 'index.html')) ? `<url><loc>https://${SITE_CONFIG.domain}/for/${b.slug}</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>` : null),
  ...FEATURES.map(f => fs.existsSync(path.join(PUBLIC_DIR, 'features', f.slug, 'index.html')) ? `<url><loc>https://${SITE_CONFIG.domain}/features/${f.slug}</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>` : null)
].filter(u => u && u.includes('<loc>'));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap);

fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'),
`User-agent: *
Allow: /
Sitemap: https://${SITE_CONFIG.domain}/sitemap.xml
`);

console.log('=== Build complete ===');
console.log(`Homepage:        ${stats.homepage}`);
console.log(`Utility pages:   ${stats.utility}`);
console.log(`Comparisons:     ${stats.comparison} / ${COMPETITORS.length}`);
console.log(`Business types:  ${stats.businessType} / ${BUSINESS_TYPES.length}`);
console.log(`Features:        ${stats.feature} / ${FEATURES.length}`);
console.log(`Missing:         ${stats.missing}`);
console.log(`Sitemap URLs:    ${urls.length}`);
if (missing.length > 0) {
  console.log('\nMissing content (re-run generate:content):');
  missing.forEach(m => console.log('  ' + m));
}
