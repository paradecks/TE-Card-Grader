# T&E Card Grader

**A hobbyist-friendly toolkit for card centering analysis and grading-report creation.**

T&E Card Grader is an independent, community-oriented project built from three original browser-based tools: a centering scanner, a certification/report builder, and a mobile grading interface. The goal is to preserve the original workflows, make them easier to understand and use, and grow them into a polished toolset for collectors.

> **Project status:** early-stage source preservation and product development. This repository is not affiliated with PSA, SGC, FCG, or any other grading company. Results are estimates for personal hobby use—not professional authentication, grading, or guarantees of market value.

## What is here

The initial source package contains three standalone HTML applications:

1. **Centering Scanner** — upload a card image, mark measurement points, inspect horizontal and vertical centering, and review an overall read.
2. **Certification Report Builder** — assemble a card report with identifying details, images, grade fields, inspection notes, centering values, and print/PDF output.
3. **Mobile Grading Interface** — enter card details, preview a slab-style presentation, save and export records, and generate image-based outputs.

The original files are being preserved as the baseline. Their calculations and behavior should be verified before they are refactored or combined.

## Product direction

- Keep the measurement logic transparent and testable.
- Make the tools approachable for collectors and hobbyists.
- Connect scanner measurements to the report workflow.
- Improve usability, accessibility, documentation, and reliability.
- Keep core workflows usable locally without requiring an account or cloud service.
- Build toward a polished desktop-friendly experience while retaining a lightweight browser option where practical.

## Quick start

The original tools are standalone HTML files. Once the source files are present in the repository, open the relevant HTML file in a modern browser. No server or account should be required for the basic local workflow.

See [PRODUCT.md](PRODUCT.md) for the product brief, feature inventory, limitations, and roadmap. See [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes.

## Important limitations

- Centering measurements depend on image quality, perspective, crop, and accurate point placement.
- A centering ratio is not a complete card grade.
- Corner, edge, and surface assessments may involve subjective/manual input.
- Any displayed grading-company names or comparison fields are references entered by the user; this project is not endorsed by those companies.
- Certification numbers and verification links are user-provided data unless explicitly connected to an authoritative source.
- Do not treat generated reports as official grading certificates.

## Open-source release

The project is intended for open-source release for hobbyists. The license is **not yet selected**; until a license file is added, all rights remain reserved by the copyright holder. Please do not assume that public repository access grants permission to redistribute or relicense the source.

## Project links

- Product landing page: [index.html](index.html)
- Product brief and roadmap: [PRODUCT.md](PRODUCT.md)
- Original source notes: [docs/ORIGINAL-SOURCE.md](docs/ORIGINAL-SOURCE.md)
- Contribution guide: [CONTRIBUTING.md](CONTRIBUTING.md)

## Disclaimer

T&E Card Grader is an independent hobby project. It does not authenticate cards, provide professional grading, or guarantee a grade, sale price, or collectible value. Users are responsible for their measurements, data, and decisions.
