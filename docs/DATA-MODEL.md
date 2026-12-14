# T&E Card Grader data model (schema v2)

The browser workbench uses a versioned, local-first record contract. The v2 contract is implemented in `app/js/record-schema.js`; legacy v1 records are migrated when loaded or imported.

## Record structure
- `edition`: sports, marvel, pokemon or generic.
- `identity`: subject, year, manufacturer, set, card number and personal record ID.
- `condition`: collector-entered overall assessment, corners, edges, surface and notes.
- `centering`: four border values, derived ratios, method and measurement timestamp.
- `evidence`: front/back image data and photo notes.
- `aiAnalysis`: optional provider-attributed, evidence-linked visual inspection, populated only after explicit consent and successful server-side analysis.
- `collection`: local tags, acquisition date and acquisition source.
- `provenance`: source, created/updated timestamps and software attribution.
- `editionData`: namespaced fields for sports, Marvel, Pokémon or other collector categories.

Legacy flat keys remain during transition so the existing interface and old exports continue to work. New code should use the namespaced fields.

## Import/export
Exports use `format: te-card-grader` and `version: 2`. Imports accept v1 and v2, reject unknown formats and reject future schema versions. Images remain browser-local data; the local record schema itself does not transmit them.

## Evidence discipline
Keep measured values, human observations, automated estimates and external reference data separate. AI observations include provider/model, timestamp, confidence, evidence location, uncertainty and mandatory human review. Never silently convert an AI estimate into a measured fact or professional grade.

## Five-product strategy
1. Centering Scanner — free community product.
2. Report Studio — free community product.
3. AI Card Inspector — premium product, opt-in AI usage.
4. Slab & Label Studio — premium personal presentation product.
5. Collection Manager — premium advanced organization product.

The current workbench shares the scanner, report and local record foundations. Premium features are not represented as live until implemented and tested. No checkout, subscription enforcement or cloud account service is connected.

## Edition strategy
Shared engine fields stay stable. Edition-specific metadata belongs under `editionData` (for example sports player/team/league; Marvel character/series/artist; Pokémon species/set/language/rarity). This avoids forking the record format for each hobby.
