# `@askkim/pedigree-cage-cards`

4x2 thermal cage, hutch, and pen cards, thermal label presets, print card translations, and 8-up batch print sheets for The Free Pedigree Project.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `cage-cards`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Source files:** 13 files under `src/plugin/`

## Notes

- Thermal 4x2 label presets and 8-up cut-guide layout helpers are candidates for moving into `@askkim/offline-pwa-engine` in a follow-up.
- Animal/pen fields, chores, and card copy remain pedigree-specific inside this content plugin.
- Extracted as `defaultStatus: "hidden"` until verified against a real thermal printer and sheet cut.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
