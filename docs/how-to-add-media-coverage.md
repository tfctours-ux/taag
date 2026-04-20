# How To Add Media Coverage

This guide explains the simplest way to add future newspaper clippings and media coverage topics to the TAAG site.

## 1. Place the Images

Add new clipping images to:

`public/images/publications`

Notes:

- This is the preferred folder for all new uploads.
- The site still supports older files in `images/publications`, but new files should go into `public/images/publications`.
- Keep image files in common web formats such as `.jpg`, `.jpeg`, `.png`, or `.webp`.

## 2. Name the Images Clearly

Use clean, descriptive, SEO-friendly filenames:

- lowercase only
- hyphens instead of spaces
- no brackets
- no generic names like `image-1.jpg`
- include the publication name where identifiable
- include the issue/topic where identifiable
- include the date if visible in the clipping

Recommended pattern:

`publication-topic-date.jpg`

Examples:

- `dunya-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg`
- `nawai-waqt-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg`
- `jang-ikhbar-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg`

## 3. Add a New Topic Entry

All media coverage content lives in:

`lib/media-coverage.ts`

Add a new topic by creating one more `createTopic({ ... })` entry inside `mediaCoverageTopics`.

Each topic should include:

- `slug`
- `title`
- `shortTitle` if useful
- `date` if known
- `category`
- `summary`
- `importance` if useful
- `tags`
- `altFocus`
- `publications`

Each publication entry should usually include:

- `imageFile`
- `publicationName`
- `city` if visible and useful
- `edition` if visible and useful
- `date` only if it differs from the topic date or needs to be explicit
- `language` if it is not the default Urdu value
- `notes` for uncertainty, alternate scans, or masthead ambiguity

Minimal example:

```ts
createTopic({
  slug: "new-topic-slug",
  title: "TAAG statement on example issue",
  shortTitle: "Example issue",
  date: "2026-05-01",
  category: "public-statement",
  summary:
    "This topic groups newspaper coverage of a TAAG statement on the example issue.",
  importance:
    "This topic matters because it shows visible press pickup around a shared TAAG position.",
  tags: ["taag", "media coverage", "example issue"],
  altFocus:
    "TAAG's statement on the example issue and the resulting newspaper coverage",
  publications: [
    {
      imageFile: "example-news-taag-example-issue-2026-05-01.jpg",
      publicationName: "Example News",
      city: "Lahore",
    },
  ],
}),
```

## 4. Mark a Topic as Featured

Featured media topics are controlled in:

`lib/media-coverage.ts`

Update the `featuredMediaTopicSlugs` list:

```ts
export const featuredMediaTopicSlugs = [
  "petroleum-pricing-statement",
  "your-new-topic-slug",
] as const;
```

Topics in that list are used by helper functions such as `getFeaturedMediaTopics()` and appear in featured media sections across the site.

## 5. Validate Image References

Run this command after adding images and updating the data:

```bash
npm run validate:media-coverage
```

What it does:

- reads `lib/media-coverage.ts`
- checks every referenced `imageFile` and `featuredImageFile`
- confirms the file exists in either:
  - `public/images/publications`
  - `images/publications`

If a file is missing, the command exits with an error and prints the missing filenames.

## 6. Practical Workflow

Use this order when adding a new media topic:

1. Rename the clipping images cleanly.
2. Put them in `public/images/publications`.
3. Add the new topic entry in `lib/media-coverage.ts`.
4. Add the topic slug to `featuredMediaTopicSlugs` if it should be featured.
5. Run `npm run validate:media-coverage`.
6. Run `npx tsc --noEmit` or your normal project checks if needed.

## 7. Important Content Rules

- Use only details that can reasonably be inferred from the clipping.
- Leave uncertain metadata partial instead of inventing it.
- Keep repeated coverage grouped under one topic where it reflects the same statement or issue.
- Let the typed media data file remain the single source of truth for archive rendering.
