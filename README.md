# T&E Card Grader

**A collector-first toolkit for card centering, condition notes, and personal card records.**

T&E Card Grader is an independent hobby project being rebuilt from three original browser-based tools: a centering scanner, a report/certification layout creator, and a mobile grading interface. The goal is to preserve the spirit of the originals and combine their useful workflows into a clear, approachable workbench for collectors.

> **Status:** first integrated browser workbench prototype is committed under `app/`. It is a functional starting point, not yet a production-validated grading system. This project is not affiliated with PSA, SGC, FCG, or any other grading company.

## Current prototype

Open [app/index.html](app/index.html) in a modern browser, or serve the repository root with any static web server and visit `/app/`.

The current local-first prototype includes:

- **Centering Scanner:** upload a card image, mark four outside card corners and four inside image-window corners, calculate horizontal/vertical border shares, or enter measurements manually. The image remains in the browser.
- **Report Studio:** enter card identity, personal assessment, corners/edges/surface observations, review date, and notes; attach centering values; print a report.
- **Collection:** save records in browser local storage, load or delete records, export a JSON backup, and import a JSON backup.
- **Privacy:** card images are read locally by the browser. No account, backend, analytics, or image upload is required.

The current centering workflow is **manual measurement entry**. The image overlay is a visual guide only; it does not detect card edges or automatically measure borders. Measurements and personal assessments are not professional grades.

## Hostinger deployment

This is a static HTML application and does not require Node.js, PHP, a database, or a build step.

1. Download or clone this repository.
2. In Hostinger File Manager, open the document root for the intended subdomain or directory.
3. Upload the contents of the repository's `app/` folder into that document root if deploying the workbench by itself. Keep `index.html` at the document root.
4. Alternatively, upload the repository root to publish the landing page and retain the app at the `/app/` path.
5. Visit the domain and test image preview, measurements, save/load, JSON export/import, and print on desktop and mobile.

For a dedicated subdomain, point its document root to a folder containing the contents of `app/`. Do not upload GitHub credentials, private keys, or unrelated project files to public web root.

## Original source preservation

The original archive was inventoried and documented in [docs/ORIGINAL-SOURCE.md](docs/ORIGINAL-SOURCE.md). The original HTML files should remain preserved as historical source material and must not be silently overwritten by rebuilt versions. Their calculations and behavior require independent verification before any original grading logic is represented as validated.

## Product direction

- Keep calculations transparent, explainable, and testable.
- Clearly distinguish user-entered measurements, derived ratios, personal observations, and any future automated estimates.
- Keep core workflows usable locally without an account or cloud service.
- Improve image handling, measurement guidance, accessibility, mobile layout, and report quality.
- Preserve each source version and document meaningful changes.

## Important limitations

- Measurements depend on consistent units and the accuracy of the user's observations.
- Image perspective, crop, lighting, and image quality can affect what a collector sees.
- A centering ratio is not a complete card grade.
- Corner, edge, and surface assessments are subjective/manual inputs.
- This project does not authenticate cards, verify certification numbers, predict third-party grades, or guarantee market value.
- Never present a personal report as an official grading certificate.

## Open-source release

The project is intended for an open-source hobbyist release. A license has not yet been selected. Until a license file is added, all rights remain reserved; public repository visibility alone does not grant permission to redistribute or relicense the source.

## Future collector editions

The product direction is a shared, local-first collector engine with distinct editions for sports cards, Marvel cards, and Pokémon cards. Each edition will have hobby-specific metadata, filters, and report styling while reusing the same centering, condition, collection, and export foundation. See [Collector Editions](docs/COLLECTOR-EDITIONS.md) for the proposed architecture and IP boundaries. These editions are planned concepts, not current released products or official partner products.

## Project links

- [Product landing page](index.html)
- [Collector workbench](app/index.html)
- [Product brief and roadmap](PRODUCT.md)
- [Original source notes](docs/ORIGINAL-SOURCE.md)
- [Contribution guide](CONTRIBUTING.md)

## Disclaimer

T&E Card Grader is an independent hobby project. It does not authenticate cards, provide professional grading, or guarantee a grade, sale price, or collectible value. Users are responsible for their measurements, records, and decisions.


## T&E Hobby Tools umbrella

This product is indexed by the umbrella repository [paradecks/Hobby-Tools](https://github.com/paradecks/Hobby-Tools). The product-specific repository remains the source of truth for the Card Grader workbench.

## Revival work

The combined revival roadmap is in [docs/REVIVAL-PLAN.md](docs/REVIVAL-PLAN.md), with the repository relationship in [docs/HOBBY-TOOLS-RELATIONSHIP.md](docs/HOBBY-TOOLS-RELATIONSHIP.md). The original owner-supplied ZIPs and extracted tools are preserved in the separate revival delivery package; future integration must not overwrite those originals.
