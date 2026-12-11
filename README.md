# Ganesh Himal Trek — first-version website

## GitHub Pages deployment

Footer update: the Ganesh Himal logo is 175px wide including its white padding. Facebook, Instagram, Pinterest and LinkedIn icons currently point to `/contact-us/`; update `footerSocialLinks` in `src/data/footer.ts` when profile URLs are ready. The company panel is explicitly attributed to Nepal Intrepid Treks & Expedition Pvt. Ltd. Its TAAN membership (2016-1599), registration (145190/072/073), PAN (603933314) and tourism licence (2102) were read from the certificates on https://www.nepalintrepidtreks.com/legal-documents on 11 December 2026. Exact certificate URLs are recorded beside the data. The registration certificate takes precedence over the differing TAAN directory transcription. Contact details and the Nepal Intrepid logo remain together in the right footer column.

Repository: https://github.com/cartoonq474-cloud/ganesh-himal-trek

Website: https://cartoonq474-cloud.github.io/ganesh-himal-trek/

Pushes to `main` run `.github/workflows/deploy.yml`: install the locked dependencies with Node 24, check Astro, build and validate the Pages artifact, then deploy it. GitHub Pages must use **GitHub Actions** as its source.

Run `npm run build:pages` to reproduce the hosted build. Astro sets the asset base; `scripts/prepare-github-pages.mjs` parses the generated HTML to adapt authored links, metadata, share URLs and the sitemap to the repository path. `scripts/verify-github-pages.mjs` checks internal routes/assets and legacy redirects. `npm run build` still produces the original custom-domain build. GitHub Pages uses the existing HTML legacy redirects because it does not support `_redirects` rules.

The current preview `noindex` and robots settings remain enabled. The contact form prepares a WhatsApp draft; it does not deliver email or take payments. Enabling search indexing and replacing the clearly marked temporary images are separate launch-content decisions.

Astro, TypeScript and Tailwind CSS. The nine-page website uses shared components, a responsive forest-green/rust visual system and labelled image placeholders. The original SEO workbook is unchanged.

## Local development

Run commands from this directory:

```sh
npm install
npm run dev
npm run check
npm run build
```

On this Windows machine, set `ASTRO_TELEMETRY_DISABLED=1` if the restricted environment prevents Astro from writing telemetry settings.

## Pages

- `/` — regional introduction, route choices, planning, team, FAQ and inquiry CTA
- `/trekking-routes/` — route chooser; separates a published route guide from custom planning
- `/ruby-valley-trek/` — seven-day Ruby Valley itinerary, homepage-style design, quotation and trip planning
- `/trekking-permits/` — official-source guide/TIMS guidance and published fees, checked 27 November 2026
- `/about-us/` — platform, contact team and clearly attributed association
- `/how-it-works/` — inquiry, planning, proposal and confirmation process
- `/contact-us/` — browser-local WhatsApp draft planner plus direct email/WhatsApp links
- `/editorial-policy/` — source standards, corrections and limits of route examples
- `/privacy-policy/` — notice describing the implemented contact flow
- `404.astro` — recovery page for missing URLs

## Design review decisions

### Ruby Valley redesign and flat URL — 11 December 2026

Ruby Valley now uses `/ruby-valley-trek/`. All active site links, canonical metadata and test routes use this flat address. The old `/routes/ruby-valley/` is a minimal noindex HTML redirect with a fallback link, not a duplicate content page. Because the site is static, this is a browser/meta-refresh redirect, not an HTTP 301; configure the permanent server redirect when the hosting platform is chosen. This earlier migration is now included in the sitewide flat URL map below.

- The new page reuses the homepage header/footer, photographic hero, eight facts, sticky section navigation, seven expandable itinerary cards and a sticky quotation sidebar. It adds rewritten overview/highlights, proposed inclusions, route sequence, preparation/packing, FAQs, placeholder gallery and a Ruby Valley-prefilled enquiry form.
- Route content lives in `src/data/ruby-valley-trek.ts`; page additions are styled in `src/styles/ruby-valley.css`. Shared itinerary and quotation components now accept trek-specific data, with unchanged base-camp defaults. The shared navigation no longer incorrectly marks Home as current on an inner page.
- The supplied competitor reference was used for the draft seven-day sequence, not its reviews, availability calendar, prices, operator credentials, named staff, partnership claims, equipment promises or payment terms. Ruby Valley remains **price on request**; USD $1,455 applies only to the base-camp trek.
- Seven days means Kathmandu departure to Kathmandu return, including road travel and six route nights. International travel and Kathmandu stays are separate. Altitudes/timings and the proposed lodge/homestay/meal plan need operational confirmation before launch; approximate metres avoid the reference's inconsistent feet conversions.
- Temporary Everest images and visible notices are retained. No email delivery, bookings, payment processing or deployment was added. Noindex protection remains in place.
- Verified: zero Astro diagnostics, successful production build and nine-page static/client tests. In the in-app browser, checked the seven-day expand/collapse flow, gallery controls and focus return, sticky desktop quote card, mobile menu, Ruby Valley-prefilled local WhatsApp draft and old-URL forwarding. No horizontal overflow was found at 320, 390, 768, 1024 or 1440 px. No message was sent. The homepage retains its 18-day itinerary and USD $1,455 starting price.

### Detailed itinerary and pricing — 11 December 2026

The homepage now features the owner's supplied 18-day Ganesh Himal Base Camp Trek, starting at **USD $1,455 per person** (currency and price basis explicitly confirmed). This replaces the earlier five-stage homepage outline; the separate Ruby Valley guide remains unchanged.

- Editable itinerary and price: `src/data/base-camp-trek.ts`. Descriptions were rewritten for this site, retaining the supplied daily sequence, meals, stays and walking times.
- Day cards and image viewer: `src/components/TrekItinerary.astro`; price/enquiry card: `src/components/TripPriceCard.astro`; responsive styling: `src/styles/itinerary.css`.
- Each day has native expand/collapse, travel/activity/accommodation details, a meals/overnight strip, descriptions and four temporary photo thumbnails. The accessible native-dialog gallery supports previous/next, arrow keys, Escape and focus restoration. Photo links also work without JavaScript.
- The price card stays beside the overview and itinerary on desktop and scrolls internally in shorter windows. On smaller screens it follows the itinerary in normal document flow. No unconfirmed discount, bestseller badge, review or booking guarantee was added.
- Owner-source inconsistencies are shown as approximate ranges: the Gatlang drive is 7–9 hours, Shertung is approximately 1,875–2,000 m pending camp confirmation, and Kathmandu is approximately 1,350 m. Final route arrangements still require operational review.
- Homepage facts, cost text, FAQs, base-camp route card and inquiry route label now reflect the 18-day trek and confirmed starting price. Enquiry links preselect this trek. Email delivery remains disconnected; nothing was deployed.
- Verification: Astro check (zero diagnostics), production build and nine-page static/client-script tests pass. The connected in-app browser verified desktop and phone layouts, no horizontal page overflow at 320/390/768/1024/1440 px, native day toggles, expand/collapse all 18 days, gallery navigation/Escape/focus return, and base-camp inquiry preselection. The earlier browser-access limitation below is superseded for this update.

### Homepage redesign — 11 December 2026

The homepage now follows the layout structure of the supplied Mardi Himal reference: a two-tier contact header, full-width image hero, overlapping eight-cell fact panel, sticky section menu, overview with quotation sidebar, expandable route stages, cost/inclusion information, photo route cards, FAQ, process band, gallery and inquiry planner. The existing forest-green/rust palette is retained. Competitor text, prices, reviews and commercial promises have not been copied. The eight inner pages retain their existing design.

- Homepage-only styles: `src/styles/home.css`; shared site header: `src/components/Header.astro` with `src/styles/header.css`. Header shortcuts for fixed departures, group booking and finding us use `/contact-us/`.
- Temporary image manifest: `src/data/home-images.ts`; eight supplied original photos are in `src/assets/preview/`.
- Every photo is from the Everest region, not Ganesh Himal. Visible notices and factual alt text identify them as placeholders. Replace the imported files and alt text, then remove notices only when all replacement photography is ready.
- Astro generates responsive WebP images. The hero loads eagerly; other photos are lazy-loaded with intrinsic dimensions.
- The five expandable route stages summarize the existing NTB seven-day reference; they are not a five-day package. Prices remain quote-based. No fake testimonials, availability or guide profiles were added.
- The shared inquiry form is also on the homepage. It still only prepares a WhatsApp draft; email delivery remains disconnected.
- Asset and Vite caches now live inside ignored `.astro/` to avoid permissions on this machine’s dependency junction. The working production preview for this review is `http://127.0.0.1:4323/` (`npm run preview -- --port 4323 --ignore-lock`); its homepage returned HTTP 200. The development server announced readiness but timed out on requests and was stopped; visual verification is still pending.
- Browser attachment was unavailable during this redesign, so visual/browser interaction checks still need a fresh run. `node scripts/verify-homepage.mjs` checks build output, all nine pages' local links/anchors/assets/metadata and isolated menu/accordion/WhatsApp client logic without sending a message. It does not claim browser-rendering verification. The browser test below has updated homepage selectors and accordion checks but was not rerun during this redesign.

### Earlier first-version decisions

- Made the destination name the main hero headline; retained the quieter editorial tagline.
- Kept the sequence focused: introduction, route choices, Ruby Valley detail, planning, team/process, questions, inquiry.
- Differentiated the published Ruby Valley guide from feasibility/custom-planning cards without inventing bookable packages.
- Replaced homepage-only navigation with real page links, active states and breadcrumbs.
- Raised body text to 16px or more and regular labels to 14px; 12–13px is reserved for secondary metadata.
- Added tablet card layouts, phone-friendly stacking, visible keyboard focus and JavaScript-disabled contact/navigation fallbacks.
- Put the form first on phones and included policy/document links in the footer.

## Shared implementation details

- Contact details and navigation: `src/data/site.ts`
- Header/footer, page hero, route cards, inquiry form and CTA: `src/components/`
- Global responsive tokens/styles: `src/styles/global.css`
- Unique page titles, descriptions and canonical URLs through `BaseLayout.astro`
- The robots meta tag and `public/robots.txt` deliberately block indexing during review. This is not access control.

## Inquiry behavior

The form prepares a message locally; it does not send email, post to an API, store a lead or confirm a booking. The user must open WhatsApp and press Send. Route links preselect the appropriate interest using an allowlisted query value. Required fields and whitespace-only names are validated. Changing details hides a stale prepared link. JavaScript-disabled browsers get disabled fields and direct-contact alternatives, avoiding an accidental GET submission.

No analytics, third-party fonts, external image requests or tracking cookies are added. Privacy and retention details must be reviewed for the final hosting and eventual delivery integration.

## Content boundaries

The current Ruby Valley draft adapts the seven-day route reference supplied by the owner; it is not a confirmed departure or a claim of verified accommodation availability. The homepage uses the separately supplied 18-day base-camp itinerary and owner-confirmed starting price. The permits page retains its official-source links and review date. Current route conditions, overnight facilities, inclusions and applicable requirements must be confirmed for the actual proposal.

Namaste Hiking Trek’s legal-document page is linked and attributed to that company. No independent validity, association membership, staff profile, traveller testimonial or current trail report is invented.

## Verification

With the local server on port 4321:

```sh
node scripts/verify.mjs
```

The script uses this machine’s bundled Playwright and Chrome. Set `TEST_BASE_URL` for another local port. It checks all nine pages, internal URLs/anchors, unique metadata, responsive overflow at 320–1440px, mobile navigation, route-to-form prefill, validation, draft encoding/recipient, absence of draft network requests/storage, no-JS fallback and 404 behavior. It writes regenerable screenshots in ignored `.qa/`. No messages are sent.

## Machine-specific disk workaround

C: ran out of space during implementation. Only generated old screenshots were removed (regenerable). Reinstallable dependencies were moved to `D:\CodexTemp\ganesh-himal-20261127\node_modules`, linked back by the project’s `node_modules` junction. Verified copies of in-use native binaries remain in ignored `.deps-in-use/`. Temporary browser-test files can use `D:\CodexTemp\ganesh-himal-20261127\tmp`. Source files and the workbook remain in their original locations. This is a local-machine workaround, not a deployment dependency; a clean checkout can use a normal npm install.

## Traveller reviews — 11 December 2026

The homepage and Ruby Valley Trek page share the review section immediately below inclusions, with a Reviews entry in both sticky menus. Six attributed review summaries are published: three Google reviews and three Tripadvisor reviews for Nepal Intrepid Treks. The owner confirmed this is their business or operating partner. These are agency reviews across the original routes shown on each card, not destination-specific Ganesh Himal or Ruby Valley testimonials.

- Data: src/data/reviews.ts; section: src/components/TravellerReviews.astro; cards: src/components/ReviewCard.astro; styles and interaction: src/styles/reviews.css, src/scripts/reviews.ts.
- Summaries are paraphrased and labelled at section level. Original reviewer names and known Tripadvisor publication dates are retained. Google dates are omitted because only relative dates were available. No individual star ratings or verified badges are inferred.
- Google profile: https://share.google/2B4czUO9n1gT0daWn — 4.8/5 from 33 reviews, manually checked 11 December 2026. This is a dated snapshot, not a live API. Recheck before publication and periodically thereafter.
- Tripadvisor sources are linked individually from the cards: supplied review r741028979 and observed reviews r738718984 and r723357533. No Tripadvisor aggregate is displayed without a separately verified numeric rating.
- No Trustpilot profile or traveller footage was supplied. Empty categories are omitted. Video functionality remains available for actual footage with captions or transcripts; it loads only after user interaction. No third-party widgets, tracking scripts or framework dependencies are added.
- Customer cards use a manual scroll-snap rail; platform cards use a responsive grid. Tabs support arrows/Home/End and panels remain available without JavaScript. scripts/verify-reviews.mjs is updated for the published content; browser checks for this change use the connected browser.
- Validation: Astro check (37 files, no errors/warnings), production build and existing nine-page verification passed. Connected-browser checks passed on both pages at 320, 390, 768, 1024 and 1440px, including placement after inclusions, category/platform keyboard navigation and the mobile customer carousel. No browser warnings/errors were recorded. The standalone browser regression script was updated but not executed in this session.
- Temporary local preview: http://127.0.0.1:4327/#reviews and http://127.0.0.1:4327/ruby-valley-trek/#reviews, served from dist by ignored .qa/serve-preview.mjs.

## Deferred launch work

1. Replace the temporary Everest-region homepage photos with licensed, correctly identified Ganesh Himal photography; check desktop/mobile rendering in a connected browser.
2. Operationally review the supplied 18-day itinerary, route conditions, altitude/time discrepancies, facilities, inclusions and terms. The starting price is owner-confirmed at USD $1,455 per person.
3. Connect and test the email inquiry service when authorized; update the privacy notice accordingly.
4. Finalize host-specific privacy details and review business content.
5. Configure deployment/domain, sitemap and approved structured data; enable indexing only after launch review.

## Footer associations — 11 December 2026

The shared footer includes a static association strip above its green content area on every page. The owner selected all twelve organizations from their reference. There are no links, certificate buttons or additional accreditation claims in this strip. Data lives in `src/data/associations.ts`, the section in `src/components/FooterAssociations.astro`, and responsive styling in `src/styles/footer-associations.css`. Layout: six columns on desktop, three below 960px, two below 641px. Official artwork as supplied by the related Namaste website is recorded in `public/images/associations/SOURCES.md`; optimized local WebP files are used on the page. The ATCF artwork has white text, so its card uses a green background for contrast.

## Sitewide flat URLs — 11 December 2026

All nine canonical content pages have root-level URLs. The complete canonical page list and six legacy mappings live in `src/data/url-map.json`. Header/footer links, cards, contact buttons, page breadcrumbs and verification scripts use the new addresses. Canonical and Open Graph URLs omit query parameters.

| Legacy URL | Final URL |
|---|---|
| /routes/ | /trekking-routes/ |
| /routes/ruby-valley/ | /ruby-valley-trek/ |
| /plan/permits/ | /trekking-permits/ |
| /about/ | /about-us/ |
| /inquire/ | /contact-us/ |
| /privacy/ | /privacy-policy/ |

`src/pages/[...legacy].astro` generates minimal noindex redirect pages for generic static hosting. Its inline redirect preserves query strings (including trek preselection) and fragments. Without JavaScript or server redirects, the meta refresh and fallback link reach the new page but cannot carry request-specific query strings.

The build also generates `dist/_redirects` with exact HTTP 301 rules for both forms of each legacy address and slash normalization for final pages. Deploy these on hosts supporting `_redirects` (such as Netlify or Cloudflare Pages). For other hosts, translate these exact mappings into their native server redirect configuration. No hosting platform or deployment was selected in this task, so production HTTP redirects are not yet verified. The simple local static preview uses the HTML fallback.

`/sitemap.xml` contains only the nine final canonical pages, excluding legacy URLs and the 404. Preview `noindex` metadata and robots blocking remain in place. At launch, review the indexing controls, add the sitemap location to robots.txt and submit the sitemap.

Run `node scripts/verify-url-structure.mjs` after building to check the sitemap, redirects, old-link removal, canonical metadata and preservation of query strings/fragments. Existing `verify-homepage.mjs` and browser regression routes are updated.

## Our Team

`/our-team/` includes the 14 profiles and portraits supplied at https://namastehikingtrek.com/team.html. Profile data is in `src/data/team.json`; image provenance is recorded in `public/images/team/SOURCES.md`. Guide enquiry links prefill the existing contact form.

## Reviews

`/reviews/` provides a searchable directory of the existing sourced summaries in `src/data/reviews.ts`. Platform and journey filters work together; dated sorting places undated reviews last. All summaries remain available without JavaScript. Layout inspiration: https://www.nepalhikingteam.com/reviews (design only; no competitor testimonials or counts imported).

## Blog

### Reusable post design — 11 December 2026

Preview the shared article template at `/blog-template/` (also linked from the blog hub). Its structure is inspired by the supplied Igloo Himalaya Treks packing-checklist page: breadcrumb, category, title and introduction, optional author/dates, reading time, wide captioned photo, key takeaway, article with a sticky contents sidebar, FAQs, sharing, author biography, related guides and a contact section. Typography and colors follow this site's branding. Article headings generate the contents automatically. On phones the contents becomes a disclosure above the article; tables scroll inside the reading column.

To add an article:

1. Copy `templates/blog-post.md` to `src/content/blog/your-post-slug.md`. The filename becomes the flat URL `/your-post-slug/`; use a unique lowercase name with hyphens.
2. Fill in the title, description, category, approved image path and factual alternative text. Write the body in Markdown, using `##` for sections and `###` for subsections. Do not add another `#` title.
3. Optionally supply a real author, publication/update dates, takeaway, FAQs and related links. Omitted dates and authors are not invented. Related guides fall back to posts/resources in the same category.
4. Keep `draft: true` while editing. For an explicitly accessible design preview, add `preview: true`; that route is built but excluded from the published library and sitemap. Preview is not private access control. Normal drafts generate no route.
5. When ready, set `draft: false` and remove `preview: true`, then build/deploy through the normal site workflow. The article automatically enters the blog's search/category library, sitemap and trailing-slash redirects. A conflicting URL fails the build.

The existing review-wide `noindex` setting remains in place. The sample is a template preview, not a newly published guide; its temporary Everest-region photograph is visibly identified and must be replaced for a Ganesh Himal publication. Remove the sample Markdown file when no longer needed; its hub preview link disappears automatically.

Shared layout: `src/layouts/BlogPostLayout.astro`; content schema: `src/content.config.ts`; route: `src/pages/[slug].astro`; styling: `src/styles/blog-post.css`; progressive enhancements: `src/scripts/blog-post.ts`. Native contents links and FAQ disclosures work without JavaScript. JavaScript adds scroll highlighting, responsive contents collapse and copy-link feedback. Social links open a composer; nothing is sent automatically.

Run `npm run check`, `npm run build`, then `node scripts/verify-blog-template.mjs`. The final command checks generated metadata, links, assets, contents targets and preview exclusion; it does not replace visual browser QA.

Article image sizing is shared through `PostHeroImage.astro` and `src/lib/blog-image-sizes.mjs`. The hero has separate 16:9 mobile and 2.5:1 desktop crops, AVIF/WebP sources, and a compressed 1200 × 630 JPEG for social metadata. Keep original photographs in `src/assets/blog/`; relative Markdown images referencing that directory automatically receive responsive AVIF variants and lazy loading. Include photo/location credits and describe display cropping where applicable. Use `post-inline-panorama` on a figure to preserve a panoramic composition; other inline figures use a 16:10 display frame.

The article uses a reading column capped at 760px and places the contents above the article below 1200px. Keep the CSS and shared image `sizes` values aligned when changing these dimensions. Image transform settings are included in the Markdown plugin identity to invalidate Astro's content cache when sizes or compression change.

Run `node scripts/verify-responsive-post.mjs` after building to check generated dimensions, crops, image budgets, lazy loading, social metadata and matching breakpoints. It writes `.qa/responsive-image-report.json` with candidate-size estimates at five viewport widths and 2x density; these are not browser measurements. `node scripts/verify-published-post.mjs` checks the published article, attribution, author and sharing controls.

`/blog/` is the editorial hub for published route guides, planning resources and traveller stories. Entries are managed in `src/data/blog.ts` and link to existing content. No publication dates or bylines are inferred. The page is linked from the shared desktop/mobile header and footer.

The blog layout uses a photo banner, featured profile, searchable category filters and a responsive three-column library, inspired by https://www.igloohimalayatreks.com/blog/. Existing mountain photography is decorative; guide portraits come from the supplied team source. Illustrated route/planning thumbnails avoid relabelling other regions as Ruby Valley.

## Owner-supplied logo — 11 December 2026

The shared header and footer now use the supplied Ganesh Himal Trek logo. The original is preserved in `src/assets/ganesh-himal-trek-logo.png`; `src/components/Logo.astro` generates responsive WebP assets and frames only the blank top/bottom margins with CSS. The footer uses a white backing to preserve the artwork's colors. Header heights and sticky content offsets account for the new logo. The source attachment remains unchanged.

Validation: Astro check passed with no diagnostics; the production build passed. Local built-file browser checks covered the homepage and About page at 320, 390, 768, 1024, 1200 and 1440px, image loading, horizontal overflow, header height and mobile menu opening/closing. Desktop and mobile header/footer screenshots were inspected. Browser requests were fulfilled directly from `dist` because the loopback preview connection timed out in the test environment.

Approved compact header sizing: desktop logo 120 x 80px with a 96px navigation row; below 1200px, logo 108 x 72px with an 88px row. Heights exclude the 1px border and contact bar. Footer logo stays at 230px wide. Shared sticky offsets follow the updated header-height variable.

The shared page layout also uses the supplied logo for browser favicons (32px and 192px PNG, plus a 16/32/48px ICO fallback) and the 180px Apple touch icon. These are resized copies of the original artwork; the previous generic mountain favicon was removed.
