# Hostinger deployment — T&E Card Grader

## Current architecture
- Static marketing site at repository root.
- Local-first collector workbench at /app/.
- Optional FastAPI visual-inspection service in /api/.
- Docker Compose runs the API as a non-root user, with a read-only root filesystem, ephemeral tmpfs, resource limits and healthcheck; it binds only to host loopback on 127.0.0.1:8000.
- Nginx snippets: deploy/nginx-rate-limit-http.conf (http context), deploy/nginx-api-location.conf (server/location), and deploy/nginx-security-headers.conf (HTTPS server).
- AI is disabled by default. No key or model is committed.

## Static site deployment
1. Create the intended subdomain in Hostinger hPanel and note its document root.
2. Deploy the launch/sports-flagship-site branch from GitHub.
3. Upload repository-root static files while preserving assets/, products/ and app/.
4. Test the homepage, product pages, pricing page and /app/ on desktop and mobile.
5. Confirm HTTPS before sharing the site publicly.

## Optional API deployment on a Hostinger VPS
1. Install Docker Engine and the Docker Compose plugin on the VPS.
2. Clone the repository outside the public web root.
3. Copy api/.env.example to a protected root-level .env file; set permissions to 600.
4. Set AI_ANALYSIS_ENABLED=false initially. Keep OPENAI_API_KEY and OPENAI_MODEL blank until a model is selected and reviewed.
5. Run docker compose up -d --build. The API is bound to 127.0.0.1:8000, not exposed to the public internet.
6. Include deploy/nginx-rate-limit-http.conf inside the Nginx http context; include deploy/nginx-security-headers.conf and deploy/nginx-api-location.conf inside the subdomain's HTTPS server block. Test Nginx configuration, then reload Nginx.
7. Verify /api/health through the HTTPS subdomain. It should report AI disabled until deliberately configured.
8. Do not enable AI until authentication, production rate limiting, privacy/terms, provider retention review, model selection, costs and representative tests are complete.

## Current limitations and safeguards
- Centering remains manual/eight-point image-plane marking; no automatic card-edge detection or perspective correction.
- AI is a server-side foundation, not a live grading service. It requires explicit per-request consent and is disabled by default.
- Images are transmitted to the configured AI provider only after consent. The API does not save uploads to persistent application storage; multipart request buffering may use temporary runtime storage (the provided container mounts /tmp as tmpfs). Provider processing/retention is governed by provider terms and account controls.
- AI output is a visual hypothesis with confidence and mandatory human review. It does not authenticate, issue or predict professional grades, or value cards.
- Checkout and subscriptions are not connected. Displayed prices are proposals only.
- The repository's public visibility does not grant reuse rights. No open-source license has been selected.

## Before production
Add production-grade authentication, rate limiting at the reverse proxy, abuse monitoring, backups and a reviewed privacy/terms policy. Run manual browser/device tests and a human-reviewed evaluation set across lighting, sleeves, foil, surface types and camera angles. Verify mobile layout, print output, export/import and Hostinger HTTPS routing.

## Provenance
Creator attribution: Timothy James Hair (founder declaration). Original supplied source archives remain historical source material and must not be overwritten. This project is not affiliated with sports leagues, teams, card manufacturers or grading companies.
