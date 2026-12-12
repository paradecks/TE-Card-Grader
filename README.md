# T&E Card Grader

**A collector-first toolkit for card centering, condition notes, detailed personal reports and portable card records.**

T&E Card Grader is an independent hobby project rebuilt from the original centering scanner, report creator and mobile grading prototypes. The Sports Workbench is the first flagship edition. Separate Marvel and Pokémon editions are planned on a shared record engine.

## Current workbench
Open app/index.html in a modern browser or serve the repository root and visit /app/.

- Eight-point image-plane centering workflow and numeric fallback.
- Front/back card image intake, held locally in browser storage.
- Detailed printable report with identity, centering, condition observations, photo evidence, limitations and provenance.
- Versioned v2 record schema with migration from v1.
- Local collection records and JSON export/import.
- Optional AI analysis UI requiring explicit per-request consent; it activates only when the optional backend is deployed and enabled.

## Optional AI API
The api/ folder contains a FastAPI service using the OpenAI Responses API and structured output. It is disabled by default, requires server-side environment variables and explicit consent, and does not persist uploaded images. It is not a professional grading/authentication service. See docs/AI-INSPECTION-ARCHITECTURE.md.

## Product and deployment
- Product landing page: index.html
- Sports Workbench: products/sports-workbench.html
- Free Centering Scanner: products/centering-scanner.html
- Proposed pricing: pricing.html (no checkout connected)
- Hostinger deployment: HOSTINGER-DEPLOY.md

## Limitations
Centering measurements depend on manual point placement and image-plane geometry; perspective is not corrected. A centering ratio is not a complete card grade. Condition observations are collector-entered or AI-assisted hypotheses requiring human confirmation. No authentication, third-party grade prediction or market value is provided.

## Original source preservation
Original archives and extracted tools remain preserved as historical source. See docs/ORIGINAL-SOURCE.md. Do not overwrite original files or claim unverified legacy calculations are validated.

## Open-source intent
The project is intended to contribute useful tools to the hobby. No license has been selected yet. Until a license file is committed, all rights remain reserved.

## Attribution and independence
Creator attribution: Timothy James Hair (founder declaration). This independent project is not affiliated with or endorsed by leagues, teams, manufacturers, Marvel, Pokémon or professional grading companies.
