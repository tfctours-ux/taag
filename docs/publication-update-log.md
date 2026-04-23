# Publication Update Log

Processed on: `2026-04-23`

## Detection Summary

- Compared `lib/media-coverage.ts` image references against the publication image folders.
- Found 3 unprocessed files:
  - `TAAG-IMG-00.webp`
  - `TAAG-IMG-01.webp`
  - `TAAG-IMG-02.webp`
- The new files were present in the legacy upload folder `images/publications`, so they were moved into the preferred public folder `public/images/publications` as part of processing.

## Processing Results

| Old filename | New filename | Topic assigned | Grouping outcome | Notes / uncertainty |
| --- | --- | --- | --- | --- |
| `TAAG-IMG-00.webp` | `jang-ikhbar-taag-gujranwala-police-mou-2026-04-18.webp` | `gujranwala-police-mou` | Created new topic | Publication identified as Jang Ikhbar. The masthead shows Lahore and Karachi; Lahore was used as the clearest city marker. |
| `TAAG-IMG-01.webp` | `gujranwala-voice-taag-gujranwala-police-mou-2026-04-18.webp` | `gujranwala-police-mou` | Grouped under the new topic | Publication identified as Gujranwala Voice. Date `2026-04-18` is clearly visible. |
| `TAAG-IMG-02.webp` | `gujranwala-police-taag-gujranwala-police-mou.webp` | `gujranwala-police-mou` | Grouped under the new topic | Official Gujranwala Police visual, not a newspaper masthead. No clear printed date is visible on the card, so it is grouped with the April 18, 2026 MOU coverage set. |

## Topic Decision

- Created a new media topic: `gujranwala-police-mou`
- Reason:
  - No existing topic in `lib/media-coverage.ts` covered the TAAG meeting with Gujranwala Police or the related MOU.
  - All three new files document the same issue, so grouping them under one new topic avoids unnecessary duplication.

## Code Updates

- Added the new topic and 3 publication/source entries to `lib/media-coverage.ts`.
- Added English and Urdu summaries for the new publication items.
- Updated the media publication builder to preserve `summaryEn` and `summaryUr` from seed data.
- Updated publication ID generation so new `.webp`, `.jpeg`, and `.png` files produce clean IDs consistently.
