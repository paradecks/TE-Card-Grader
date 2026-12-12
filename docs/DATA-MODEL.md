# T&E Card Grader data model (schema v2)

The browser workbench uses a versioned, local-first record contract. The v2 contract is implemented in `app/js/record-schema.js`; legacy v1 records are migrated when loaded or imported.

## Record structure
- `edition`: sports, marvel, pokemon or generic.
- `identity`: subject, year, manufacturer, set, card number and personal record ID.
- `condition`: collector-entered overall assessment, corners, edges, surface and notes.
- `centering`: four border values, derived ratios, method and measurement timestamp.
- `evidence`: front/back image data and photo notes.
- `aiAnalysis`: reserved for opt-in, provider-attributed, evidence-linked analysis; null until implemented.
- `provenance`: source, created/updated timestamps and software attribution.

Legacy flat keys remain during transition so the existing interface and old exports continue to work. New code should use the namespaced fields.

## Import/export
Exports use `format: te-card-grader` and `version: 2`. Imports accept v1 and v2, reject unknown formats and reject future schema versions. Images remain browser-local data; this schema does not transmit them.

## Evidence discipline
Keep measured values, human observations, automated estimates and external reference data separate. Any future AI observation must include provider/model, timestamp, confidence, evidence references, uncertainty and human-review state. Never silently convert an AI estimate into a measured fact or professional grade.

## Edition strategy
Shared engine fields stay stable. Edition-specific metadata belongs under `editionData` (for example sports player/team/league; Marvel character/series/artist; Pokémon species/set/language/rarity). This avoids forking the record format for each hobby.
