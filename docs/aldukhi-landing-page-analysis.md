# Al-Dukhi Cleaning: landing page analysis

**Site:** https://www.aldukhicleaner.com/ · **Market:** Dammam and the Eastern Province, Saudi Arabia · **Language:** Arabic (RTL)
**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, on Vercel · **Reviewed:** 6 December 2026

Scope of this review: the home page, as seen in a browser on 6 December 2026. The numbers below are single readings, not a lab test. There are no ranking or traffic results here, because the work is still in progress.

## 1. What the page is

A one-page-style home for a local cleaning and pest control business. The visitor sees a team photo, a headline, a call to action and sticky call and WhatsApp buttons. Below that come stats, 12 services, an about block, testimonials, blog cards and a WhatsApp contact block. There is no contact form; every enquiry goes to WhatsApp or phone.

Page height is about 10,700 px on a 1024 px screen, with roughly 3,600 characters of text. That is a light amount of copy for a page that has to rank for the main keyword.

## 2. Section by section

| Section | What it does | Verdict |
|---|---|---|
| Header | Email, WhatsApp and call icons, phone number, 5-item menu, "احجز موعدك" button | Good. The phone number is always visible. Menu collapses to a hamburger at 1024 px, which hides the number on tablets. |
| Hero | Full-width team photo, H1 "عناية واحترافية فائقة لكل مكان", one sentence, button "خدماتنا المتميزة" | Weak message. The H1 and sentence are generic. They name no service, no city and no offer. The button sends people to the services list, not to a booking. |
| Stats | 98% satisfaction, 4.9/5 rating, 10+ years | Useful only if each number can be shown. Link the rating to the real Google profile and keep a source for the 98%. |
| Services | 12 service cards (buildings, ceramic polishing, upholstery, tanks, facades, pest control, A/C, schools, government, offices, malls, factories) with a short detail panel | Strong coverage. Every service has its own page with a keyword URL. The home cards are thin, with 3 to 4 bullets each. |
| About | Brand and trust block | Needs real proof: team photos, licences, products used, before and after. |
| Testimonials | Review cards | Only worth keeping if they are real, with names and dates, ideally matching Google reviews. |
| Blog | 10 cards with a day and month but no year | Titles are generic and the dates look template-like. Show a year or drop the dates, and link to real articles. |
| Contact | "Skip the forms", WhatsApp button, address, phone, email, hours | Good for this market. One problem: hours say 7:00 am to 12:00 pm, while the same block promises service "around the clock". Fix one of them. |
| Footer | Service links, 4 city links, "Developed and Optimized by Nazmul" | Good internal linking to service and city pages. |

## 3. Conversion

What works:
- Sticky call and WhatsApp buttons on the left on every screen size.
- WhatsApp link opens with an Arabic message already written, so the customer only has to press send.
- No form to fill in, which suits Saudi mobile users.
- Phone number is tappable (`tel:`) in 5 places.

What to improve:
1. Hero button should open WhatsApp with the service in the message. "خدماتنا المتميزة" only scrolls down.
2. No price signal anywhere. Even "free inspection" or "price after a free visit" lowers the fear of asking.
3. No response-time promise ("we reply within 10 minutes") next to the buttons.
4. No service-area line in the hero (Dammam, Khobar, Qatif, Jubail, Al-Ahsa). Customers want to know "do you come to me?" in the first screen.
5. No before and after photos for the two services people judge by sight: sofa and ceramic cleaning.
6. Tracking: WhatsApp and call clicks need to be sent as conversion events before ads can be optimized. Without this, paid ads run blind.

## 4. SEO review (what is already in place)

Good:
- Title and meta description name the service, the city and the phone number. Language is `ar`, direction is `rtl`.
- Canonical tag, XML sitemap with `lastmod`, and a robots file that allows Googlebot and the main AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended).
- LocalBusiness and Organization JSON-LD with the legal name, alternate names and logo.
- Keyword-based Arabic URLs for 12 service pages and city pages (for example `/شركة-تنظيف-كنب-بالدمام/`).
- One H1, a clear heading order for the service cards.
- Fast first load in my browser: about 0.5 s to first byte and about 1.4 s to the load event. Treat this as one sample.

To fix or verify:
1. **H1 has no keyword.** The title says "شركة تنظيف بالدمام", but the H1 does not. Put the main service and city in the H1 and keep the brand line as the sub-heading.
2. **Canonical host.** I browsed `www.aldukhicleaner.com`, but the canonical points to `aldukhicleaner.com`. That is fine if `www` redirects with a 301 to the apex. Check that every URL does it the same way, and that sitemap and schema use the same host.
3. **Images.** 54 images on the page and 34 have an empty alt. Decorative ones can stay empty, but service images and the team photo need Arabic alt text.
4. **Empty H2 elements.** Several H2 tags have no readable text in the rendered page. Check whether they hold only icons or hidden text, and fill them or change them to a non-heading tag.
5. **Thin home copy.** Add a short paragraph per service with the city name and what the job includes, plus an FAQ block with FAQPage schema (price, time, safety of pest products, areas).
6. **Blog.** Real, dated articles that link to the matching service pages. Cards with no articles behind them waste crawl budget.
7. **Google Business Profile.** The keyword research in this project found no profile and no Maps visibility at the time. The map pack drives most local jobs, so this is the top off-site task.
8. **Brand spelling.** Use one Arabic spelling (الدوخي) and one English spelling in the site, the profile and every directory.
9. **AI answers.** The crawlers are allowed, but the brand was not named in any tested AI answer. Clear service pages, FAQ schema and citations from directories help here.

## 5. Redesign plan

1. Hero: H1 with service and city, one line on areas and speed, two buttons (WhatsApp with prefilled service, and Call), and a real team photo.
2. A trust strip under the hero: real Google rating and review count, licence number, years in business.
3. Service grid with an icon, one sentence, a "from" price or "free inspection" tag and a WhatsApp button per card.
4. Before and after gallery for sofa, tank and ceramic jobs.
5. "How it works" in 3 steps: message us, free inspection, job done.
6. Area block with the cities and links to the city pages.
7. FAQ with schema, then testimonials tied to Google reviews.
8. Sticky bottom bar on mobile with Call and WhatsApp, larger than today.

## 6. Paid ads plan

The matching Google Ads plan is in the project repo (`docs/GOOGLE-ADS-BLUEPRINT.md`). Summary:
- Search campaigns by service and city, using the keyword research as the source. The main term "شركة تنظيف بالدمام" has the largest volume in the study (about 8,100 a month in Saudi Arabia), and pest control in Dammam is the second biggest.
- Call and WhatsApp click conversions tracked before the first riyal is spent.
- Ads send people to the matching service page, not to the home page.
- Review search terms weekly and add negatives (jobs, free, courses, other cities).

## 7. Priority order

1. Hero H1 and button (a few hours, high impact).
2. Conversion tracking for WhatsApp and call clicks.
3. Fix opening hours and the host and canonical check.
4. Alt text, empty H2s and FAQ with schema.
5. Google Business Profile.
6. Real blog posts, before and after photos, review links.
7. Launch ads once tracking works.
