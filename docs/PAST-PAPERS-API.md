# Past-papers data and API

The exam-paper directory is generated from the official South African Department of Basic Education (DBE) scraper output. The website links to DBE documents; it does not copy or republish the PDF files.

## Generated files

- `scrapper/past-papers.json` is the canonical normalized data file.
- `public/api/past-papers/index.json` lists every normalized subject and its available years.
- `public/api/past-papers/{subject-slug}/{year}.json` is the page-sized response used by the website.
- `src/app/data/past-paper-catalog.ts` contains the summary used to render every normalized subject and its year cards through one uniform subject-card system.

These files are generated. Do not edit individual API files or the TypeScript catalog by hand.

## Duplicate handling

Documents are identified by their decoded DBE `fileticket`. Direct PDF links are identified by their normalized official path. A document is stored once even when DBE lists it on several exam pages.

The canonical record keeps an `occurrences` array so that its original year, session, exam page, subject label, title, language, paper number and document type are not lost. Stable IDs use the form `dbe-{hash}`.

## API response

The index endpoint returns:

```json
{
  "meta": {
    "schemaVersion": "1.0.0",
    "totalSubjects": 66
  },
  "data": [
    {
      "name": "Accounting",
      "slug": "accounting",
      "totalDocuments": 276,
      "availableYears": 17,
      "availableOnWebsite": true,
      "years": [
        {
          "year": 2025,
          "documentCount": 24,
          "apiPath": "/api/past-papers/accounting/2025.json"
        }
      ]
    }
  ]
}
```

A subject/year endpoint returns `meta` plus a `data` array. Each document includes:

- `id`, `title`, `subject`, `subjectSlug` and `year`
- `session`, `sessions` and `examination`
- `documentType`, `documentTypeLabel`, `language` and `paperNumber`
- `downloadUrl`, `resolvedPdfUrl` and `sourcePageUrl`
- `appearances`, preserving all matching DBE source contexts

All exposed document and source links are validated as official `education.gov.za` URLs during generation.

## Refreshing the data

From the project root, prepare API files from the current scraper JSON:

```bash
npm run papers:prepare
```

Check that the canonical JSON, API responses and catalog are current without changing them:

```bash
npm run papers:check
```

Running the scraper from `scrapper/` now normalizes and prepares the results only after a successful scrape:

```bash
npm run scrape
```

If scraping fails, normalization does not run and the error must be resolved before retrying.
