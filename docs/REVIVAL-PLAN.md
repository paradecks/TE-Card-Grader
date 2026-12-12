# Revival Plan — Combined T&E Hobbyist Tools

## What is being reunited

The owner supplied two source packages for revival:
- `Grade Certification Creator.zip` — three original standalone applications: centering scanner, high-value report builder, and mobile grading interface.
- `te-card-centering-local-edition.zip` — a newer six-file PWA centering scanner with eight-point manual measurement, visual overlays, offline shell, and printable results.

The repository's existing `app/` workbench already consolidates card identity, manually entered border measurements, report creation, and local collection records. The revival combines that integrated product direction with the original eight-point scanner and the original mobile/report workflows, while retaining each original source separately.

## Product family

1. **Centering Scanner** — point-based manual measurement and transparent ratios.
2. **Report Studio** — personal condition notes, card details, photos, measurements, and print/PDF.
3. **Private Record & Slab Creator** — local personal record identifiers and presentation graphics.
4. **Collection Manager** — planned shared card records, search, tags, acquisition details, and portable exports.
5. **Hobbyist Toolkit** — coordinated free/local edition plus optional paid convenience features after validation.

## Ownership and credit

Original project creator attribution: **Timothy James Hair**, as declared by the owner. Preserve source dates, filenames, checksums, and Git history. Audit third-party fonts, libraries, assets, and any externally sourced code before licensing or commercial release.

## Work sequence

### Stage 0 — Preserve
- Keep original ZIPs byte-for-byte in the delivery archive.
- Preserve extracted HTML and PWA files separately.
- Do not overwrite original formulas or behavior.

### Stage 1 — Validate
- Verify the eight-point midpoint-distance measurement geometry.
- Test known 50/50, 60/40, zero-width, and asymmetric border cases.
- Validate point order, malformed quadrilaterals, perspective, image rotation, and large images.
- Review local storage, import parsing, generated identifiers, QR-like graphics, and outbound network behavior.

### Stage 2 — Integrate
- Add a shared card record model.
- Pass scanner measurements and image references into Report Studio.
- Consolidate record save/load/export/import behavior.
- Make the report identify which values are measured, user-entered, estimated, or imported.

### Stage 3 — Polish
- Add zoom/pan and individual point adjustment.
- Improve mobile touch targets, keyboard operation, contrast, and print layout.
- Remove misleading default price/grade examples or mark them clearly as sample/user-entered.
- Replace the QR-like graphic with a standards-compliant implementation only if a real verification workflow is built.

### Stage 4 — Release
- Select an explicit license with owner approval.
- Publish setup, privacy, backup, and limitation documentation.
- Add reproducible test fixtures and a release checklist.
- Tag a version only after all acceptance checks pass.

## Commercial options to test
- Free centering scanner to introduce the brand.
- One-time paid report templates and batch PDF export.
- Optional collection-management bundle.
- Premium private label/slab layouts.
- Avoid subscriptions until there is a real ongoing service cost or user benefit.

## Non-goals
No card authentication, official grading, guaranteed grade prediction, third-party certification lookup, or unverified market valuation claims.
