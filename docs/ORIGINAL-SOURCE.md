# Original Source Baseline

## Supplied archive

- Archive: `Grade Certification Creator.zip`
- Archive size: 19,552 bytes
- Archive contents: three standalone HTML applications
- Archive supplied in conversation: December 6, 2026

## Files in the archive

| Original filename | Size | Purpose |
|---|---:|---|
| `Card Centering Grade and Report.html` | 18,680 bytes | Centering scanner and measurement interface |
| `Grade Certification Creator.html` | 25,452 bytes | High-value card report/certification-style report builder |
| `Mobile gradeing.html` | 25,483 bytes | Mobile grading and slab/report interface |

## Preservation rules

- Treat these files as the original baseline.
- Do not silently rewrite or replace their formulas, thresholds, or workflow.
- Keep a pristine copy separate from any refactored implementation.
- Record changes in Git history and explain why each behavior changes.
- Compare any new implementation against the original using repeatable test cases.

## Initial observations

### Centering scanner
The interface presents horizontal and vertical measurements, an overall read, a card-photo upload, a demo-layout action, and a reset action. The original implementation uses eight marked points to calculate border relationships. The calculation details and threshold boundaries still require a dedicated code review and test suite before being described as validated.

### Report builder
The interface includes certification and grade fields, card/set details, front/back images, grading-cost information, comparison fields, inspection notes, centering values, and print/save-to-PDF output.

### Mobile interface
The interface includes card metadata, image inputs, grade and condition fields, slab rendering, local record actions, PNG exports, JSON import/export, and multiple views. A Collectors Cove verification URL pattern appears in the source; its endpoint and behavior have not been verified.

## Validation status

This document records the archive inventory and visible interface behavior. It does **not** certify that every control works, that measurements are accurate, or that any third-party verification or pricing integration is live.

## Checksums

Checksums should be generated from the extracted original files and added here when the pristine files are committed to the repository.
