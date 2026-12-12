# T&E Card Grader

**Five collector products. Two free for the hobby. Three optional premium tools.**

T&E Card Grader is an independent hobby project rebuilt from the original centering scanner, report creator and mobile grading prototypes. The Sports edition is first, with separate Pokémon and Marvel editions planned on a shared local-first engine.

## The five products

1. **Centering Scanner — Free:** eight-point manual border measurements and transparent ratios.
2. **Report Studio — Free:** personal card reports with photos, centering and collector-entered observations.
3. **AI Card Inspector — Premium, planned:** opt-in visual inspection with evidence, confidence and human review. API foundation exists but is disabled.
4. **Slab & Label Studio — Premium, in development:** personal slab-inspired labels and keepsake exports. A local PNG/print prototype is available at app/slab-studio.html.
5. **Collection Manager — Premium, in development:** advanced collection organization. Local records and JSON portability are already part of the workbench.

See [the product catalog](products/index.html) and [pricing proposal](pricing.html). Pricing figures are planning proposals only; no checkout or billing is connected.

## Current workbench

Open app/index.html in a modern browser or serve the repository root and visit /app/.

- Eight-point image-plane centering workflow and numeric fallback.
- Front/back card image intake, held locally in browser storage.
- Detailed printable report with identity, centering, condition observations, photo evidence, limitations and provenance.
- Versioned v2 record schema with migration from v1.
- Local collection records, search, tags, acquisition date/source and JSON export/import and CSV collection export.
- Optional AI analysis UI requiring explicit per-request consent; it activates only when the optional backend is deployed and enabled.

## Optional AI API

The api/ folder contains a FastAPI service using the OpenAI Responses API and structured output. It is disabled by default, requires server-side environment variables and explicit consent, and does not persist uploaded images. It is not a professional grading/authentication service. See docs/AI-INSPECTION-ARCHITECTURE.md.

## Product and deployment
- Homepage: index.html
- Five-product catalog: products/index.html
- Sports flagship page: products/sports-workbench.html
- Product detail pages: products/
- Proposed pricing: pricing.html
- Hostinger deployment: HOSTINGER-DEPLOY.md and HOSTINGER-OWNER-CHECKLIST.md
- Launch gates: docs/LAUNCH-READINESS.md
- Community beta roadmap: docs/COMMUNITY-BETA-ROADMAP.md
- Contribution guidance: CONTRIBUTING.md

## Limitations
Centering measurements depend on manual point placement and image-plane geometry; perspective is not corrected. A centering ratio is not a complete card grade. Condition observations are collector-entered or AI-assisted hypotheses requiring human confirmation. No authentication, third-party grade prediction or market value is provided.

## Original source preservation
Original archives and extracted tools remain preserved as historical source. See docs/ORIGINAL-SOURCE.md. Do not overwrite original files or claim unverified legacy calculations are validated.

## Open-source intent
The project is intended to contribute useful tools to the hobby. No license has been selected yet. Until a license file is committed, all rights remain reserved.

## Attribution and independence
Creator attribution: Timothy James Hair (founder declaration). This independent project is not affiliated with or endorsed by leagues, teams, manufacturers, Marvel, Pokémon or professional grading companies.
