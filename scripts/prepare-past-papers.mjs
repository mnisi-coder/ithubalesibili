import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIRECTORY = path.resolve(SCRIPT_DIRECTORY, '..');
const SOURCE_FILE = path.join(PROJECT_DIRECTORY, 'scrapper', 'past-papers.json');
const API_DIRECTORY = path.join(PROJECT_DIRECTORY, 'public', 'api', 'past-papers');
const CATALOG_FILE = path.join(PROJECT_DIRECTORY, 'src', 'app', 'data', 'past-paper-catalog.ts');
const CHECK_ONLY = process.argv.includes('--check');
const SCHEMA_VERSION = '1.0.0';
const DBE_SOURCE_URL = 'https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx';

const SUBJECT_ALIASES = new Map([
  ['accounting (senior certificate)', 'Accounting'],
  ['agricultural management practices', 'Agricultural Management Practices'],
  ['agricultural mangement practices', 'Agricultural Management Practices'],
  ['business studies (senior certificate)', 'Business Studies'],
  ['civil technology', 'Civil Technology'],
  ['computer aplication technology', 'Computer Applications Technology'],
  ['computer applicaitons technology', 'Computer Applications Technology'],
  ['computer application technology', 'Computer Applications Technology'],
  ['computer applications technology', 'Computer Applications Technology'],
  ['dance studies', 'Dance Studies'],
  ['engineering graphic and design', 'Engineering Graphics and Design'],
  ['engineering graphics design', 'Engineering Graphics and Design'],
  ['english first additional language', 'English FAL'],
  ['geography', 'Geography'],
  ['isindebele', 'IsiNdebele'],
  ['isizulu', 'IsiZulu'],
  ['life sciences', 'Life Sciences'],
  ['life sciences version 1', 'Life Sciences'],
  ['physical science', 'Physical Sciences'],
  ['relgious studies', 'Religion Studies'],
  ['religious studies', 'Religion Studies'],
  ['religion studies (senior certificate)', 'Religion Studies'],
  ['sepedi', 'Sepedi'],
  ['setswana', 'Setswana']
]);

const LANGUAGE_NAMES = new Map([
  ['afrikaans', 'Afrikaans'],
  ['english', 'English'],
  ['isindebele', 'IsiNdebele'],
  ['isixhosa', 'IsiXhosa'],
  ['isizulu', 'IsiZulu'],
  ['sepedi', 'Sepedi'],
  ['sesotho', 'Sesotho'],
  ['setswana', 'Setswana'],
  ['siswati', 'Siswati'],
  ['tshivenda', 'Tshivenda'],
  ['xitsonga', 'X' + 'itsonga']
]);

const DOCUMENT_TYPE_LABELS = {
  'answer-book': 'Answer book',
  document: 'Supporting document',
  exemplar: 'Exemplar',
  memorandum: 'Memorandum',
  'question-paper': 'Question paper',
  'supplementary-paper': 'Supplementary paper'
};

function clean(value) {
  if (value === null || value === undefined) return null;
  const cleaned = String(value).replace(/\s+/g, ' ').trim();
  return cleaned || null;
}

function slugify(value) {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function stableId(key) {
  return `dbe-${createHash('sha256').update(key).digest('hex').slice(0, 16)}`;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseOfficialUrl(value, fieldName) {
  const cleaned = clean(value);
  if (!cleaned) return null;

  let parsed;
  try {
    parsed = new URL(cleaned);
  } catch {
    throw new Error(`${fieldName} is not a valid absolute URL: ${cleaned}`);
  }

  const hostname = parsed.hostname.toLowerCase();
  if (hostname !== 'education.gov.za' && !hostname.endsWith('.education.gov.za')) {
    throw new Error(`${fieldName} is not an official education.gov.za URL: ${cleaned}`);
  }
  return parsed;
}

function canonicalDocumentKey(record) {
  const parsed = parseOfficialUrl(record.resolvedPdfUrl || record.downloadUrl, 'Document URL');
  if (!parsed) throw new Error(`Document is missing a URL: ${JSON.stringify(record)}`);

  if (parsed.pathname.toLowerCase().endsWith('/linkclick.aspx')) {
    const fileTicket = parsed.searchParams.get('fileticket');
    if (fileTicket) return `fileticket:${safeDecode(fileTicket).trim()}`;
  }

  const decodedPath = safeDecode(parsed.pathname)
    .replace(/\/{2,}/g, '/')
    .replace(/\/$/, '')
    .toLowerCase();
  return `path:${parsed.hostname.toLowerCase()}${decodedPath}`;
}

function languageLevel(title) {
  const value = clean(title) || '';
  if (/\b(first additional language|fal)\b/i.test(value)) return 'FAL';
  if (/\b(home language|hl)\b/i.test(value)) return 'HL';
  if (/\b(second additional language|sal)\b/i.test(value)) return 'SAL';
  return null;
}

function canonicalSubject(record) {
  const original = clean(record.subject) || 'Uncategorised';
  const withoutYear = original
    .replace(/:\s*20\d{2}(?:\s*[-–]\s*20\d{2})?$/i, '')
    .trim();
  const key = withoutYear.toLowerCase();
  let subject = SUBJECT_ALIASES.get(key) || withoutYear;
  const level = languageLevel(`${original} ${record.title || ''}`);

  const languageBase = subject.replace(/\s+(?:FAL|HL|SAL)$/i, '');
  const canonicalLanguageName = LANGUAGE_NAMES.get(languageBase.toLowerCase());
  if (level && canonicalLanguageName) subject = `${canonicalLanguageName} ${level}`;

  return subject;
}

function normalizeDocumentType(value) {
  const type = slugify(clean(value) || 'document');
  return DOCUMENT_TYPE_LABELS[type] ? type : 'document';
}

function occurrenceKey(occurrence) {
  return [
    occurrence.year,
    occurrence.session,
    occurrence.examination,
    occurrence.examinationPageUrl,
    occurrence.subject,
    occurrence.sourceSubject,
    occurrence.title,
    occurrence.language,
    occurrence.paperNumber,
    occurrence.documentType
  ].map(value => value ?? '').join('\u001f');
}

function sortOccurrences(a, b) {
  return b.year - a.year
    || (a.session || '').localeCompare(b.session || '')
    || a.subject.localeCompare(b.subject)
    || a.title.localeCompare(b.title)
    || a.examination.localeCompare(b.examination);
}

function sortDocuments(a, b) {
  const aLatest = a.occurrences[0]?.year || 0;
  const bLatest = b.occurrences[0]?.year || 0;
  return bLatest - aLatest
    || a.subjects[0].localeCompare(b.subjects[0])
    || a.title.localeCompare(b.title)
    || a.id.localeCompare(b.id);
}

function rowsFromInput(input) {
  if (Array.isArray(input)) return input;
  if (!input || !Array.isArray(input.data)) {
    throw new Error('past-papers.json must be a scraper array or the normalized API envelope.');
  }

  return input.data.flatMap(document => {
    const occurrences = Array.isArray(document.occurrences) && document.occurrences.length
      ? document.occurrences
      : [document];
    return occurrences.map(occurrence => ({
      year: occurrence.year,
      session: occurrence.session,
      examination: occurrence.examination,
      examinationPageUrl: occurrence.examinationPageUrl,
      subject: occurrence.sourceSubject || occurrence.subject || document.subjects?.[0],
      title: occurrence.title || document.title,
      language: occurrence.language ?? document.language,
      paperNumber: occurrence.paperNumber ?? document.paperNumber,
      documentType: occurrence.documentType || document.documentType,
      downloadUrl: document.downloadUrl,
      resolvedPdfUrl: document.resolvedPdfUrl
    }));
  });
}

function normalizeRows(rows) {
  const documents = new Map();

  for (const record of rows) {
    const year = Number(record.year);
    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      throw new Error(`Invalid examination year: ${record.year}`);
    }

    const examinationPageUrl = parseOfficialUrl(record.examinationPageUrl, 'Examination page URL')?.href || null;
    const downloadUrl = parseOfficialUrl(record.downloadUrl, 'Download URL')?.href || null;
    const resolvedPdfUrl = parseOfficialUrl(record.resolvedPdfUrl, 'Resolved PDF URL')?.href || null;
    const documentKey = canonicalDocumentKey({ downloadUrl, resolvedPdfUrl });
    const subject = canonicalSubject(record);
    const documentType = normalizeDocumentType(record.documentType);
    const occurrence = {
      year,
      session: clean(record.session),
      examination: clean(record.examination) || `${year} examination papers`,
      examinationPageUrl,
      subject,
      subjectSlug: slugify(subject),
      sourceSubject: clean(record.subject) || subject,
      title: clean(record.title) || DOCUMENT_TYPE_LABELS[documentType],
      language: clean(record.language),
      paperNumber: clean(record.paperNumber),
      documentType
    };

    if (!documents.has(documentKey)) {
      documents.set(documentKey, {
        id: stableId(documentKey),
        title: occurrence.title,
        documentType,
        language: occurrence.language,
        paperNumber: occurrence.paperNumber,
        subjects: [],
        downloadUrl,
        resolvedPdfUrl,
        occurrences: [],
        _occurrenceKeys: new Set()
      });
    }

    const document = documents.get(documentKey);
    if (!document.downloadUrl && downloadUrl) document.downloadUrl = downloadUrl;
    if (!document.resolvedPdfUrl && resolvedPdfUrl) document.resolvedPdfUrl = resolvedPdfUrl;
    if (!document._occurrenceKeys.has(occurrenceKey(occurrence))) {
      document._occurrenceKeys.add(occurrenceKey(occurrence));
      document.occurrences.push(occurrence);
    }
  }

  return [...documents.values()].map(document => {
    document.occurrences.sort(sortOccurrences);
    document.subjects = [...new Set(document.occurrences.map(item => item.subject))]
      .sort((a, b) => a.localeCompare(b));
    const representative = document.occurrences[0];
    delete document._occurrenceKeys;
    return {
      ...document,
      title: representative.title,
      documentType: representative.documentType,
      language: representative.language,
      paperNumber: representative.paperNumber
    };
  }).sort(sortDocuments);
}

function createApiDocument(document, subject, year) {
  const appearances = document.occurrences
    .filter(item => item.subject === subject && item.year === year)
    .map(item => ({
      session: item.session,
      examination: item.examination,
      examinationPageUrl: item.examinationPageUrl,
      title: item.title,
      sourceSubject: item.sourceSubject,
      language: item.language,
      paperNumber: item.paperNumber,
      documentType: item.documentType
    }));
  const primary = appearances[0];

  return {
    id: document.id,
    title: primary.title,
    subject,
    subjectSlug: slugify(subject),
    year,
    session: primary.session,
    sessions: [...new Set(appearances.map(item => item.session).filter(Boolean))],
    examination: primary.examination,
    documentType: primary.documentType,
    documentTypeLabel: DOCUMENT_TYPE_LABELS[primary.documentType] || DOCUMENT_TYPE_LABELS.document,
    language: primary.language,
    paperNumber: primary.paperNumber,
    downloadUrl: document.downloadUrl,
    resolvedPdfUrl: document.resolvedPdfUrl,
    sourcePageUrl: primary.examinationPageUrl,
    appearances
  };
}

function apiDocumentSort(a, b) {
  const sessionOrder = ['November', 'October/November', 'May/June', 'Feb/March', 'Exemplar'];
  const typeOrder = ['question-paper', 'memorandum', 'answer-book', 'supplementary-paper', 'exemplar', 'document'];
  const aSession = sessionOrder.indexOf(a.session);
  const bSession = sessionOrder.indexOf(b.session);
  const aType = typeOrder.indexOf(a.documentType);
  const bType = typeOrder.indexOf(b.documentType);
  return (aSession === -1 ? 99 : aSession) - (bSession === -1 ? 99 : bSession)
    || (aType === -1 ? 99 : aType) - (bType === -1 ? 99 : bType)
    || (a.paperNumber || '').localeCompare(b.paperNumber || '', undefined, { numeric: true })
    || (a.language || '').localeCompare(b.language || '')
    || a.title.localeCompare(b.title)
    || a.id.localeCompare(b.id);
}

function createApiPages(documents) {
  const subjectYears = new Map();

  for (const document of documents) {
    for (const occurrence of document.occurrences) {
      const key = `${occurrence.subject}\u001f${occurrence.year}`;
      if (!subjectYears.has(key)) subjectYears.set(key, { subject: occurrence.subject, year: occurrence.year, documentIds: new Set() });
      subjectYears.get(key).documentIds.add(document.id);
    }
  }

  const documentById = new Map(documents.map(document => [document.id, document]));
  const pages = [...subjectYears.values()].map(({ subject, year, documentIds }) => {
    const data = [...documentIds]
      .map(id => createApiDocument(documentById.get(id), subject, year))
      .sort(apiDocumentSort);
    return {
      subject,
      subjectSlug: slugify(subject),
      year,
      response: {
        meta: {
          schemaVersion: SCHEMA_VERSION,
          subject,
          subjectSlug: slugify(subject),
          year,
          totalDocuments: data.length,
          sourceName: 'South African Department of Basic Education',
          sourceUrl: DBE_SOURCE_URL
        },
        data
      }
    };
  });

  return pages.sort((a, b) => a.subject.localeCompare(b.subject) || b.year - a.year);
}

function createIndex(pages, generatedAt) {
  const grouped = new Map();
  for (const page of pages) {
    if (!grouped.has(page.subject)) grouped.set(page.subject, []);
    grouped.get(page.subject).push({
      year: page.year,
      documentCount: page.response.meta.totalDocuments,
      apiPath: `/api/past-papers/${page.subjectSlug}/${page.year}.json`
    });
  }

  const data = [...grouped.entries()].map(([name, years]) => ({
    name,
    slug: slugify(name),
    totalDocuments: years.reduce((total, year) => total + year.documentCount, 0),
    availableYears: years.length,
    availableOnWebsite: true,
    years: years.sort((a, b) => b.year - a.year)
  })).sort((a, b) => a.name.localeCompare(b.name));

  return {
    meta: {
      schemaVersion: SCHEMA_VERSION,
      generatedAt,
      totalSubjects: data.length,
      sourceName: 'South African Department of Basic Education',
      sourceUrl: DBE_SOURCE_URL
    },
    data
  };
}

function createCatalog(index) {
  const items = index.data.map(summary => [
    summary.name,
    summary.slug,
    summary.totalDocuments,
    summary.years.map(year => [year.year, year.documentCount])
  ]);

  return `// Generated by scripts/prepare-past-papers.mjs. Do not edit by hand.\n\n`
    + `export interface PastPaperYearSummary {\n  year: number;\n  documentCount: number;\n}\n\n`
    + `export interface PastPaperSubjectSummary {\n  name: string;\n  slug: string;\n  totalDocuments: number;\n  availableYears: number;\n  years: PastPaperYearSummary[];\n}\n\n`
    + `type SubjectCatalogRow = [string, string, number, Array<[number, number]>];\n\n`
    + `const SUBJECT_ROWS: SubjectCatalogRow[] = ${JSON.stringify(items)};\n\n`
    + `export const PAST_PAPER_SUBJECTS: PastPaperSubjectSummary[] = SUBJECT_ROWS.map(\n`
    + `  ([name, slug, totalDocuments, years]) => ({\n`
    + `    name,\n    slug,\n    totalDocuments,\n    availableYears: years.length,\n`
    + `    years: years.map(([year, documentCount]) => ({ year, documentCount }))\n`
    + `  })\n);\n`;
}

async function jsonFileContents(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

async function assertFileEquals(file, expected) {
  const actual = await readFile(file, 'utf8').catch(() => null);
  if (actual !== expected) throw new Error(`Generated file is missing or stale: ${path.relative(PROJECT_DIRECTORY, file)}`);
}

async function collectJsonFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectJsonFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.json')) files.push(fullPath);
  }
  return files;
}

async function main() {
  const inputText = await readFile(SOURCE_FILE, 'utf8');
  const input = JSON.parse(inputText);
  const rows = rowsFromInput(input);
  const documents = normalizeRows(rows);
  const existingMeta = !Array.isArray(input) ? input.meta : null;
  const generatedAt = existingMeta?.generatedAt || (await stat(SOURCE_FILE)).mtime.toISOString();
  const totalSourceRecords = existingMeta?.totalSourceRecords || rows.length;
  const occurrenceCount = documents.reduce((total, document) => total + document.occurrences.length, 0);
  const years = [...new Set(documents.flatMap(document => document.occurrences.map(item => item.year)))].sort((a, b) => b - a);
  const master = {
    meta: {
      schemaVersion: SCHEMA_VERSION,
      generatedAt,
      sourceName: 'South African Department of Basic Education',
      sourceUrl: DBE_SOURCE_URL,
      totalSourceRecords,
      totalUniqueDocuments: documents.length,
      totalOccurrences: occurrenceCount,
      duplicateDocumentRowsMerged: totalSourceRecords - documents.length,
      earliestYear: Math.min(...years),
      latestYear: Math.max(...years)
    },
    data: documents
  };
  const pages = createApiPages(documents);
  const index = createIndex(pages, generatedAt);
  const catalog = createCatalog(index);
  const expectedApiFiles = new Map([
    [path.join(API_DIRECTORY, 'index.json'), await jsonFileContents(index)],
    ...pages.map(page => [
      path.join(API_DIRECTORY, page.subjectSlug, `${page.year}.json`),
      `${JSON.stringify(page.response, null, 2)}\n`
    ])
  ]);

  if (CHECK_ONLY) {
    await assertFileEquals(SOURCE_FILE, await jsonFileContents(master));
    await assertFileEquals(CATALOG_FILE, catalog);
    const actualFiles = await collectJsonFiles(API_DIRECTORY);
    if (actualFiles.length !== expectedApiFiles.size) {
      throw new Error(`Expected ${expectedApiFiles.size} API JSON files but found ${actualFiles.length}.`);
    }
    for (const [file, contents] of expectedApiFiles) await assertFileEquals(file, contents);
  } else {
    await writeFile(SOURCE_FILE, await jsonFileContents(master));
    await rm(API_DIRECTORY, { recursive: true, force: true });
    await mkdir(API_DIRECTORY, { recursive: true });
    for (const [file, contents] of expectedApiFiles) {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, contents);
    }
    await writeFile(CATALOG_FILE, catalog);
  }

  console.log(`${CHECK_ONLY ? 'Verified' : 'Prepared'} ${documents.length.toLocaleString()} unique documents from ${totalSourceRecords.toLocaleString()} source rows.`);
  console.log(`Merged ${(totalSourceRecords - documents.length).toLocaleString()} duplicate document rows while retaining ${occurrenceCount.toLocaleString()} occurrences.`);
  console.log(`Generated ${pages.length.toLocaleString()} subject/year API responses covering ${years.at(-1)}-${years[0]}.`);
}

main().catch(error => {
  console.error(`Past-paper preparation failed: ${error.message}`);
  process.exitCode = 1;
});
