import { SITE_CONFIG } from '../data/config.js';
import { head, nav, footer } from './shared-components.js';

// Placeholder until the $0 Payhip product is published; then point SITE_CONFIG.accountantUrl at Payhip.
export function renderAccountantDownload() {
  return `${head({
    title: 'Free Accountant Edition download - FreshLedger Pro',
    description: 'The FreshLedger Accountant Edition is a separate, free $0 download for your CPA.',
    canonicalPath: '/accountant-download/'
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Accountant Edition</span>
  <h1>Free Accountant Edition download</h1>
  <p class="lead">A separate download for your CPA. $0.</p>
</div></header>

<section class="section"><div class="wrap prose">
  <p><strong>The download is not published on Payhip yet.</strong> Until it is, email <a href="mailto:${SITE_CONFIG.supportEmail}">${SITE_CONFIG.supportEmail}</a> and we will send it.</p>
  <p>The Accountant Edition opens only a signed accountant package that a FreshLedger Pro client sends. <a href="/accountants">How it works</a>.</p>
</div></section>

${footer()}`;
}
