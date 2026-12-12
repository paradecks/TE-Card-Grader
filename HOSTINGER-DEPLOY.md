# Hostinger deployment — T&E Card Grader

## Current architecture
- Static marketing site at the repository root.
- Collector workbench prototype at /app/.
- Shared marketing styles at /assets/site.css.
- Product pages at /products/.
- No Node build, database, server runtime or environment secrets are required for the current static site.

## Deploy to a subdomain
1. Create the intended subdomain in Hostinger hPanel and note its document root.
2. Clone or download the launch/sports-flagship-site branch from this repository.
3. Upload the repository contents into the subdomain document root, preserving assets/, products/ and app/.
4. Set the document root default page to index.html if needed.
5. Test the homepage, product pages, pricing page and /app/ on desktop and mobile.
6. Confirm HTTPS is active before sharing the subdomain publicly.

## Important current limitations
- The existing workbench is a browser-only prototype with manual centering and user-entered condition observations.
- AI image inspection is a planned feature, not implemented by this static release.
- Checkout and subscriptions are not connected. Pricing page amounts are proposed launch prices only.
- No image is sent to an AI provider by the current prototype.
- Do not claim AI grading is live until the backend, provider, privacy controls, costs and tests are in place.

## Planned engineering milestones
1. Build a shared, versioned card record schema and persist scanner measurements with the report.
2. Add image-quality checks and transparent geometric measurements; keep perspective limitations visible.
3. Add an opt-in server-side AI analysis endpoint with provider abstraction, secrets stored only in Hostinger environment variables, consent and retention controls.
4. Structure AI output as evidence-linked observations, confidence, uncertainty and human confirmation—not an official grade.
5. Produce a detailed report with image evidence, centering, corners, edges, surface, defects, limitations and provenance.
6. Add account/billing only after a provider and unit economics are validated.
7. Publish the centering scanner and portable data tools with an explicit license after source/IP review.

## Provenance
Creator attribution: Timothy James Hair (founder declaration). Original supplied source archives remain historical source material and must not be overwritten. This project is not affiliated with sports leagues, teams, card manufacturers or grading companies.
