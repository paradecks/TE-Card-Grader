# Product Brief — T&E Card Grader

## Product vision

Give trading-card collectors and hobbyists an approachable way to inspect centering, organize card details, and create clean personal grading reports—without needing a professional grading service or a complicated subscription platform.

## Who it is for

- Trading-card collectors who want to understand card centering.
- Hobby graders who want repeatable, documented measurements.
- Sellers who want a consistent way to prepare informational condition reports.
- Clubs, collectors, and makers who want a local-first tool they can inspect and improve.

## Core workflow

1. Add a front and/or back card image.
2. Enter identifying details such as player, year, set, card number, team, and division.
3. Measure horizontal and vertical centering using marked points.
4. Review the measurements and any tilt or alignment observations.
5. Enter manual observations for corners, edges, and surface.
6. Assemble a report with the images, notes, measurements, and user-entered grade.
7. Print or save the report for personal records or sharing.

## Original feature inventory

### Centering Scanner
Observed in the supplied original HTML:
- Card-photo upload.
- Eight measurement points.
- Horizontal and vertical measurements.
- Centering ratios and an overall read.
- Demo layout and reset controls.
- Visual indication of strong centering, mild tilt, and noticeable off-center results.

### Certification Report Builder
Observed in the supplied original HTML:
- Certification number and grade fields.
- Card/set and title details.
- Front and back image inputs.
- Header and summary text.
- Grading-cost field.
- Comparison fields labelled PSA, SGC, and FCG, including grade/price entries.
- Inspection notes and premium/quote remark.
- Horizontal and vertical centering fields.
- Print / Save PDF and reset-demo actions.

These company names and fields are part of the original interface; they do not indicate affiliation, endorsement, or verified market-price data.

### Mobile Grading Interface
Observed in the supplied original HTML:
- Front and back photo inputs.
- Player, year, set, card number, team, and division fields.
- Demo autofill and auto-cert controls.
- Grade, centering, corners, edges, surface, and notes fields.
- Slab rendering and certificate saving.
- Low, average, and high fields plus a source field.
- Slab, label, and report PNG exports.
- JSON export/import.
- Capture, Grade, Preview, and Records views.
- An install-app control.

The original mobile file includes a reference to a Collectors Cove verification URL pattern. Its live behavior and destination have not yet been independently validated. Do not present it as a working public verification service until tested.

## Product principles

1. **Measurement transparency:** document formulas, units, assumptions, and thresholds.
2. **No invented precision:** distinguish measured values from visual estimates and manual assessments.
3. **Local-first:** keep basic grading and reporting available without sign-in or cloud storage.
4. **User ownership:** make it easy to export records and images in open formats.
5. **Clear provenance:** identify which values were measured, entered by the user, or imported.
6. **Honest presentation:** reports must clearly state that they are hobby assessments, not official grading certificates.
7. **Accessible design:** readable contrast, keyboard support, responsive layouts, and understandable controls.

## Proposed release scope

### Phase 0 — Preserve
- Archive the three original HTML applications unchanged.
- Record source filenames, provenance, and checksums.
- Identify external links, browser permissions, storage behavior, and dependencies.
- Confirm no secrets or private customer data are present.

### Phase 1 — Verify
- Trace the centering calculations and threshold logic.
- Build test cases for known border measurements.
- Test image orientation, perspective, crop, and point placement.
- Verify report fields and print output.
- Test mobile record export/import and persistence.
- Document known limitations.

### Phase 2 — Integrate and polish
- Create a shared card record model.
- Connect scanner output to report fields.
- Unify visual language and navigation.
- Improve validation, error states, keyboard use, and mobile layout.
- Add clear source labels for estimates and user-entered values.

### Phase 3 — Hobbyist release
- Select and add an open-source license.
- Publish installation and usage documentation.
- Add sample/demo data that contains no personal information.
- Add issue templates and contribution guidance.
- Tag a versioned release only after the core workflows pass tests.

## Non-goals for the initial release

- Official authentication or professional grading.
- Guaranteed grade predictions.
- Automated market valuations without a verified data source.
- Claims of affiliation with third-party grading companies.
- Mandatory accounts, subscriptions, or cloud uploads.
- Silent transmission of card images or personal records.

## Release acceptance checklist

- [ ] Original files preserved unchanged.
- [ ] Centering equations and thresholds documented.
- [ ] Known-measurement test cases pass.
- [ ] Scanner-to-report workflow verified.
- [ ] Print/PDF output checked in common browsers.
- [ ] JSON export/import round-trip verified.
- [ ] Privacy and external network behavior documented.
- [ ] License selected and added.
- [ ] README and landing page match actual functionality.
- [ ] Version tagged and release notes published.


## Planned launch pricing and platform access

The following launch pricing is the current storefront plan; it is not a live checkout offer until payment links and fulfillment are configured and tested.

| Product | Planned price | Access |
|---|---:|---|
| Centering Scanner | Free | Local-first browser workbench |
| Report Studio | Free | Personal reports and local records |
| AI Card Inspector | $2.49 per report | One assisted inspection report |
| Slab & Label Studio | $9.99 one-time | One purchase unlocks supported web, desktop, and mobile editions |
| Collection Manager | $7.99/month or $79.99/year | Expanded card history, linked records, and detailed reports |

The free scanner and Report Studio remain available without an account. AI-assisted output is informational only and must not be presented as authentication, an official grade, or a guaranteed grading prediction. Paid checkout is not enabled by this pricing display alone.
