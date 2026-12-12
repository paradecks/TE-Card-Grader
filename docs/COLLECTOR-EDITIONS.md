# T&E Collector Editions — Product Architecture

## Direction

Build one dependable collector-tool engine, then publish distinct editions for different collecting communities. Each edition should feel native to its hobby rather than like one generic database with a different logo.

The first edition remains the T&E Sports Card Workbench. Planned companion editions:

- **T&E Sports Card Workbench** — baseball, basketball, football, hockey, soccer, racing, and other sports cards.
- **T&E Marvel Card Workbench** — Marvel trading cards and related character/entertainment card sets.
- **T&E Pokémon Card Workbench** — Pokémon TCG cards and collection records.

These are product concepts, not claims of affiliation with leagues, publishers, or rights holders.

## Shared engine

All editions should share the same tested core:

1. Card image intake and local image handling.
2. Eight-point manual centering measurement and transparent ratio calculation.
3. Numeric measurement fallback.
4. Condition observations: corners, edges, surface, and notes.
5. Personal report generation and print/PDF.
6. Collection records, search/filter, and JSON export/import.
7. Local-first privacy and clear data provenance.
8. Optional future sync only as a separately designed, opt-in feature.

Keep the shared data model versioned. Edition-specific metadata belongs in a namespaced editionData object so the common scanner and report engine do not fork unnecessarily.

## Edition-specific metadata

### Sports

Suggested fields:
- Sport, league, team, player/athlete.
- Season/year, manufacturer, set, card number.
- Rookie designation (user-entered/verified separately).
- Parallel/insert, serial numbering, autograph, memorabilia.
- Front/back notes and provenance/source.

Sports categories should be configurable so the product can expand beyond baseball without changing the core card record.

### Marvel

Suggested fields:
- Character(s), team/group, title/set, release year.
- Card number, series, artist/illustrator where printed.
- Base/insert/variant, foil/parallel, special finish.
- Autograph or memorabilia indicator, if applicable.
- Universe/storyline as optional collector metadata.

### Pokémon

Suggested fields:
- Pokémon name/species, set, release year, card number.
- Language, rarity, type, HP, illustrator.
- Holo/reverse holo, promo, alternate art, special illustration, and other finish/variant notes.
- Evolution stage and set code where applicable.

Do not hard-code changing rarity taxonomies or market values as authoritative. Keep values editable and record their source/date when imported.

## Product experience

Each edition should have:
- Its own name, visual identity, landing page, onboarding language, default filters, sample records, and report styling.
- A clear switch/route into the relevant edition, not a confusing all-hobbies form.
- The same familiar scanner and record-saving behavior.
- Import/export that identifies the edition and schema version.

A collector who owns multiple kinds of cards should be able to use multiple editions without duplicating the underlying engine or mixing their collections by accident.

## IP, brand, and data boundaries

- Use T&E-created visual identity and generic card silhouettes for product UI.
- Do not use Marvel, Pokémon, league, team, or grading-company logos/artwork as product branding without appropriate permission.
- Do not imply sponsorship, endorsement, affiliation, authentication, or official grading.
- User-supplied card photos stay local in the initial release.
- Do not scrape or redistribute copyrighted card databases or artwork.
- Keep market price fields optional, source-attributed, and date-stamped; never invent valuations.
- Preserve the original source archives and document all derivative changes.

## Suggested sequence

1. Finish and manually test the sports workbench scanner-to-report workflow.
2. Stabilize a shared, versioned card record schema and JSON round-trip.
3. Make the sports edition a clean first release.
4. Reuse the engine for Pokémon metadata and collection filters.
5. Reuse the engine for Marvel metadata and report presentation.
6. Validate each edition with real collectors before adding paid features.

## Release gates

- [ ] Manual desktop and touch-device scanner tests pass.
- [ ] Known geometry test fixtures verify ratio calculations.
- [ ] Scanner values persist correctly in saved records.
- [ ] JSON export/import round-trip preserves image and edition metadata.
- [ ] Reports clearly label personal assessments.
- [ ] Edition identity and disclaimers are clear.
- [ ] No third-party logos, artwork, or unlicensed datasets are bundled.
- [ ] Original source remains preserved.
