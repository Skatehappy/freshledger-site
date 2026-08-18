# FreshLedger Pro — Deindexing Diagnosis & Fix

Repo: `C:\Projects\freshledger\freshledger-site` (the directive's path `C:\NEWEST OF THE NEW\freshledgerpro.com`
does not exist; actual repo located via memory `reference_freshledger_site`). GitHub
`Skatehappy/freshledger-site` · Vercel · Date: 2026-08-17.

## 1. Root cause (BLOCKING) — canonicals + sitemap declared the apex, which 308-redirects to www

Every `<link rel="canonical">`, every sitemap `<loc>`, and the `robots.txt` `Sitemap:` line pointed
at the **apex** `https://freshledgerpro.com`. The live Vercel deployment serves **`www` as the
primary domain and 308-redirects the apex to www**:

```
https://freshledgerpro.com/                       -> 308 -> https://www.freshledgerpro.com/
https://www.freshledgerpro.com/                   -> 200
https://freshledgerpro.com/vs/xero               -> 308 -> https://www.freshledgerpro.com/vs/xero
https://www.freshledgerpro.com/vs/xero           -> 200
```

So **every canonical URL the site declared was a redirect, not a 200.** The served page at
`https://www.freshledgerpro.com/vs/xero` (200) declared its canonical as
`https://freshledgerpro.com/vs/xero/` — a URL that 308-redirects. Google's indexer strongly
disfavors a page whose `rel=canonical` is itself a redirect; after the relaunch migrated the
previously-indexed apex URLs into redirects while still naming the apex as canonical, Google
**dropped the apex URLs and could not cleanly re-establish the www URLs** → mass deindexing. The
~7 survivors are the most robust URLs (homepage and a few) that Google canonicalized to www despite
the conflicting signal.

**Compounding defect (canonical/sitemap disagreement):** canonical tags carried a **trailing slash**
(`/vs/xero/`, `/pricing/`) while the sitemap and all internal links used the **no-slash** clean form
(`/vs/xero`, `/pricing`). Under `cleanUrls:true` + `trailingSlash:false` both variants return 200 on
www (duplicate URLs), and the canonical named a *different* URL than the sitemap — a second layer of
canonical instability on top of the host redirect.

**Ruled out (not the cause):**

| Check | Result |
|---|---|
| `robots.txt` `Disallow: /` | No — permissive (`Allow: /`) |
| `noindex` meta on content pages | None (repo `.html` + `scripts/` swept) |
| `X-Robots-Tag: noindex` header | None (live headers on 200 pages) |
| All canonicals → homepage | No — each is self-referencing (but to a redirecting URL) |
| Sitemap empty/deleted | No — 38 entries present |
| Pages 404ing | No — all 38 return 200 on www |
| Deployment protection | Cannot check via CLI — see Manual Action #1 |

Classification: **BLOCKING** (broken canonical: every canonical/sitemap URL is a redirect hop).

## 2. Timeline reconstruction

| When | Event |
|---|---|
| Mid-May 2026 | ~40 pages indexed (the **pre-relaunch** subscription-mode site; not in this repo's git history). |
| **2026-05-21 23:16 EDT** | **Commit `196aa4f` "Initial FreshLedger Pro marketing site (buy mode, 37 pages)"** — the buy-mode **relaunch**, deployed to Vercel. This build declares **apex** canonical + apex sitemap + apex robots, but the Vercel project serves **www** as primary (308 apex→www). |
| May 19–25 2026 | GSC deindexing cliff (40 → 7). Google recrawls; every indexed apex URL now 308-redirects, and the served www pages name the redirecting apex as canonical. Google drops them. |
| May 21 → Aug 2026 | **Only one commit exists in the entire repo.** Nothing was reverted or corrected → the misconfiguration persisted → **flat at 7 indexed for three months** (explains the zero recovery). |

**Why recovery never happened:** the root cause was baked into the single relaunch build and never
changed. There was no code regression to revert — the launch itself shipped apex-canonical against a
www-serving deployment.

**One unknown for Rob to corroborate:** the exact date Vercel's www-primary/apex-redirect setting
took effect (whether the pre-relaunch site served the apex at 200). The four GSC event markers
(Manual Action #3) should pinpoint this.

## 3. Git log — event window

```
git log --oneline --after="2026-05-15" --before="2026-06-30"
196aa4f Initial FreshLedger Pro marketing site (buy mode, 37 pages)   [2026-05-21 23:16 EDT]
```
Entire repo history is this single commit. No commits in June. No revert.

## 4. robots.txt — before / after

**Before** (declared apex sitemap host, which redirects):
```
User-agent: *
Allow: /
Sitemap: https://freshledgerpro.com/sitemap.xml
```
**After** (www host, 200):
```
User-agent: *
Allow: /
Sitemap: https://www.freshledgerpro.com/sitemap.xml
```
robots was permissive throughout — never a blocking factor; only the sitemap host was wrong.

## 5. Pages with noindex

**None.** No `noindex` meta in any `.html`, no `noindex` string in `scripts/`, no `X-Robots-Tag`
header on any live 200 page.

## 6. HTTP header findings

Live `curl -I` on www 200 pages: `HTTP/1.1 200 OK`, `Content-Type: text/html`, **no `X-Robots-Tag`**.
Apex and `http://` variants 308-redirect to `https://www` (expected domain canonicalization).

## 7. Canonical tag findings

- Pattern: **self-referencing** (not the all-to-homepage collapse), but each pointed at the
  **apex + trailing-slash** form → a redirecting URL.
- Fixed at source (`scripts/templates/shared-components.js` `head()` + `scripts/data/config.js`):
  canonical now `https://www.freshledgerpro.com<path>` with **no trailing slash**, matching the
  served 200 URL, the sitemap, and internal links exactly. Verified across all 38 pages.

## 8. Sitemap — before / after

| | Before | After |
|---|---|---|
| Host | `https://freshledgerpro.com` (apex → 308) | `https://www.freshledgerpro.com` (200) |
| Entries | 38 | 38 (unchanged; matches page inventory) |
| Path form | no trailing slash (already correct) | no trailing slash |
| URLs removed | — | 0 (all 38 return 200 with zero hops after host fix) |

## 9. Internal link fixes

**0.** All internal `href`s were already root-relative, clean, no-slash (`/vs/xero`, `/pricing`),
matching the corrected canonical/sitemap form. Nothing to change.

## 10. Phase 4 verification results

- **4.1 Build:** `node scripts/build-pages.js` → 38 pages + sitemap + robots. Success. (Content step
  `generate:content` was **not** re-run — no API call, no content rewriting; templates render stored
  JSON in `scripts/data/generated/`.)
- **4.2 Crawl simulation (live www, all 38 corrected sitemap URLs):** `checked=38 · non200=0 ·
  redirect_hops=0 · X-Robots-Tag noindex=0`. **PASS.**
- **4.3 noindex re-check:** zero `noindex` meta on any content page (repo + live).
- **4.4 robots re-check:** permissive (`Allow: /`), www sitemap line.

**Note:** these 38 www URLs already served 200 pre-deploy; the fix makes the site's own
canonicals/sitemap/robots *point at them*, so Google stops seeing redirects on recrawl. The
corrected files go live on push/deploy (Manual Action #4).

## 11. Manual actions for Rob

1. **Vercel → freshledgerpro.com → Settings → Deployment Protection** — confirm nothing (auth/password)
   is enabled. (Cannot be checked from CLI.)
2. **GSC → Security & Manual Actions** — confirm no active manual action (three months flat could also
   mask one).
3. **GSC → Page Indexing chart** — click the four event markers (May 19–Jun 21) and record each;
   they should pinpoint when the apex→www redirect/relaunch registered.
4. **Push `Skatehappy/freshledger-site` → Vercel auto-deploy.** Changes are committed locally but
   **not pushed** (push = outward deploy; the origin URL also embeds a classic PAT — see hygiene note).
   *I can push if you confirm.* Then GSC → URL Inspection → Request Indexing on the homepage and the
   five highest-intent pages (`/pricing`, `/vs/quickbooks-online`, `/vs/quickbooks-desktop`,
   `/features/payroll-built-in`, `/features/941-tax-forms`).
5. **GSC → Sitemaps → resubmit** `https://www.freshledgerpro.com/sitemap.xml`.
6. **Property alignment:** if the GSC property is the apex URL-prefix, add a **Domain property**
   (covers apex+www) or a `https://www.freshledgerpro.com` URL-prefix property so the www URLs are
   attributed. Monitor indexed count weekly for four weeks; if no climb after two weeks post-deploy,
   escalate (possible manual action → reconsideration request).

### Decision option (faster potential recovery, Rob-only)
The entire site — config, sitemap, canonicals, robots, and likely the pre-relaunch index — was
**apex-oriented**; www-primary is probably an unintended Vercel default. If the ~40 pages were
historically indexed at the **apex**, the fastest recovery may be to **flip Vercel's primary domain
to `freshledgerpro.com` (redirect www→apex)** in Project → Settings → Domains, then **revert the
one-line host change** in `scripts/data/config.js` (isolated in its own commit for exactly this).
The trailing-slash canonical fix is correct under either host and should stay. I implemented the
**www** path because it is the only zero-redirect fix achievable without dashboard access and it
matches the current live 200 host. Either path eliminates the canonical→redirect root cause.

## Hygiene note
The `origin` remote URL embeds a plaintext GitHub classic PAT. Consider rotating it and using a
credential helper instead of an in-URL token.

## Release gate
Not done on CC's say-so. Done when Rob confirms: (1) Phase 4 passes (zero noindex, zero redirect
hops, permissive robots — my run: 38/38, 0 hops, 0 noindex), and (2) GSC indexed count climbs above
20 within four weeks of deploy. Push/deploy (Manual Action #4) is the remaining bridge to live.
