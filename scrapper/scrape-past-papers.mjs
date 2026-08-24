import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const START_URL =
  'https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx';

const OUTPUT_FILE = 'past-papers.json';
const ERROR_FILE = 'scrape-errors.json';

const PAGE_TIMEOUT = 60_000;
const RETRIES = 3;

/*
 * Keep requests gentle because this is a government website.
 */
const PAGE_DELAY = 800;
const REDIRECT_DELAY = 100;

/*
 * Set this to false if you only want the original DBE links and
 * do not want to try resolving LinkClick.aspx redirects.
 */
const RESOLVE_LINKCLICK_URLS = true;

/*
 * ------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------
 */

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeText(value = '') {
  return String(value)
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractYear(value = '') {
  const match = String(value).match(/\b(19|20)\d{2}\b/);

  return match ? Number(match[0]) : null;
}

function extractSession(value = '') {
  const text = normalizeText(value).toLowerCase();

  if (/may\s*\/\s*june|may\s+and\s+june|may-june/i.test(text)) {
    return 'May/June';
  }

  if (/feb\s*\/\s*march|february\s*\/\s*march/i.test(text)) {
    return 'Feb/March';
  }

  if (/oct\s*\/\s*nov|october\s*\/\s*november/i.test(text)) {
    return 'October/November';
  }

  if (/november/i.test(text)) {
    return 'November';
  }

  if (/june/i.test(text)) {
    return 'June';
  }

  if (/may/i.test(text)) {
    return 'May';
  }

  if (/supplementary/i.test(text)) {
    return 'Supplementary';
  }

  if (/exemplar/i.test(text)) {
    return 'Exemplar';
  }

  return null;
}

function detectLanguage(value = '') {
  const text = normalizeText(value);

  if (/\bafrikaans\b/i.test(text)) {
    return 'Afrikaans';
  }

  if (/\benglish\b/i.test(text)) {
    return 'English';
  }

  if (/\bisiZulu\b/i.test(text)) {
    return 'isiZulu';
  }

  if (/\bisiXhosa\b/i.test(text)) {
    return 'isiXhosa';
  }

  if (/\bSepedi\b/i.test(text)) {
    return 'Sepedi';
  }

  if (/\bSesotho\b/i.test(text)) {
    return 'Sesotho';
  }

  if (/\bSetswana\b/i.test(text)) {
    return 'Setswana';
  }

  if (/\bsiSwati\b/i.test(text)) {
    return 'siSwati';
  }

  if (/\bTshivenda\b/i.test(text)) {
    return 'Tshivenda';
  }

  if (/\bXiTsonga\b|\bXitsonga\b/i.test(text)) {
    return 'Xitsonga';
  }

  if (/\bisiNdebele\b/i.test(text)) {
    return 'isiNdebele';
  }

  return null;
}

function detectPaperNumber(value = '') {
  const text = normalizeText(value);

  let match = text.match(/\bP\s*([1-4])\b/i);

  if (match) {
    return `P${match[1]}`;
  }

  match = text.match(/\bPaper\s*([1-4])\b/i);

  if (match) {
    return `P${match[1]}`;
  }

  return null;
}

function detectDocumentType(value = '') {
  const text = normalizeText(value).toLowerCase();

  if (
    text.includes('memo') ||
    text.includes('memorandum') ||
    text.includes('marking guideline') ||
    text.includes('marking guidelines')
  ) {
    return 'memorandum';
  }

  if (
    text.includes('answer book') ||
    text.includes('answer booklet')
  ) {
    return 'answer-book';
  }

  if (text.includes('exemplar')) {
    return 'exemplar';
  }

  if (text.includes('supplementary')) {
    return 'supplementary-paper';
  }

  if (
    text.includes('question paper') ||
    /\bp\s*[1-4]\b/i.test(text) ||
    /\bpaper\s*[1-4]\b/i.test(text)
  ) {
    return 'question-paper';
  }

  return 'document';
}

function isOfficialEducationUrl(value) {
  try {
    const url = new URL(value);

    const hostname = url.hostname.toLowerCase();

    return (
      hostname === 'education.gov.za' ||
      hostname === 'www.education.gov.za' ||
      hostname.endsWith('.education.gov.za')
    );
  } catch {
    return false;
  }
}

function looksLikeDocumentUrl(value) {
  try {
    const url = new URL(value);

    const pathAndQuery = `${url.pathname}${url.search}`.toLowerCase();

    return (
      /\.(pdf|zip|doc|docx|xls|xlsx|ppt|pptx)(?:$|\?)/i.test(
        pathAndQuery
      ) ||
      pathAndQuery.includes('linkclick.aspx') ||
      pathAndQuery.includes('/portals/0/')
    );
  } catch {
    return false;
  }
}

function isDirectPdfUrl(value) {
  try {
    const url = new URL(value);

    return /\.pdf$/i.test(url.pathname);
  } catch {
    return false;
  }
}

function uniqueBy(items, getKey) {
  const map = new Map();

  for (const item of items) {
    const key = getKey(item);

    if (!map.has(key)) {
      map.set(key, item);
    }
  }

  return [...map.values()];
}

/*
 * ------------------------------------------------------------
 * Browser navigation with retry
 * ------------------------------------------------------------
 */

async function gotoWithRetry(page, url, description) {
  let lastError;

  for (let attempt = 1; attempt <= RETRIES; attempt += 1) {
    try {
      console.log(
        `   Opening ${description} - attempt ${attempt}/${RETRIES}`
      );

      await page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: PAGE_TIMEOUT
      });

      await page.waitForTimeout(1000);

      return;
    } catch (error) {
      lastError = error;

      console.warn(
        `   Attempt ${attempt} failed: ${error.message}`
      );

      if (attempt < RETRIES) {
        await sleep(1500 * attempt);
      }
    }
  }

  throw lastError;
}

/*
 * ------------------------------------------------------------
 * Extract the year/session pages from the main DBE page
 * ------------------------------------------------------------
 */

async function getExaminationPages(page) {
  await gotoWithRetry(
    page,
    START_URL,
    'DBE past papers index'
  );

  const pages = await page.evaluate(() => {
    function clean(value = '') {
      return String(value)
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function official(value) {
      try {
        const url = new URL(value, window.location.href);

        const hostname = url.hostname.toLowerCase();

        return (
          hostname === 'education.gov.za' ||
          hostname === 'www.education.gov.za' ||
          hostname.endsWith('.education.gov.za')
        );
      } catch {
        return false;
      }
    }

    function documentUrl(value) {
      try {
        const url = new URL(value, window.location.href);

        const complete =
          `${url.pathname}${url.search}`.toLowerCase();

        const isFileTicket =
          url.pathname.toLowerCase().includes('linkclick.aspx') &&
          url.searchParams.has('fileticket');

        return (
          /\.(pdf|zip|doc|docx|xls|xlsx)(?:$|\?)/i.test(
            complete
          ) ||
          isFileTicket
        );
      } catch {
        return false;
      }
    }

    const results = [];

    for (const anchor of document.querySelectorAll('a[href]')) {
      const text = clean(anchor.textContent);

      if (!text) {
        continue;
      }

      /*
       * All examination page labels contain a year.
       */
      if (!/\b(?:19|20)\d{2}\b/.test(text)) {
        continue;
      }

      /*
       * Helps avoid unrelated year links.
       */
      if (
        !/(exam|examination|paper|papers|exemplar|common|nsc|sc)/i.test(
          text
        )
      ) {
        continue;
      }

      let url;

      try {
        url = new URL(
          anchor.getAttribute('href'),
          window.location.href
        ).href;
      } catch {
        continue;
      }

      if (!official(url)) {
        continue;
      }

      /*
       * The main page should give us examination PAGE links,
       * not individual PDFs.
       */
      if (documentUrl(url)) {
        continue;
      }

      results.push({
        examination: text,
        url
      });
    }

    return results;
  });

  return uniqueBy(
    pages,
    (item) => `${item.examination}|${item.url}`
  );
}

/*
 * ------------------------------------------------------------
 * Extract papers from one examination page
 * ------------------------------------------------------------
 */

async function extractDocumentsFromPage(
  page,
  examinationPage
) {
  await gotoWithRetry(
    page,
    examinationPage.url,
    examinationPage.examination
  );

  return page.evaluate(() => {
    function clean(value = '') {
      return String(value)
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function officialUrl(value) {
      try {
        const url = new URL(value, window.location.href);

        const hostname = url.hostname.toLowerCase();

        return (
          hostname === 'education.gov.za' ||
          hostname === 'www.education.gov.za' ||
          hostname.endsWith('.education.gov.za')
        );
      } catch {
        return false;
      }
    }

    function documentUrl(value) {
      try {
        const url = new URL(value, window.location.href);

        const complete =
          `${url.pathname}${url.search}`.toLowerCase();

        return (
          /\.(pdf|zip|doc|docx|xls|xlsx|ppt|pptx)(?:$|\?)/i.test(
            complete
          ) ||
          complete.includes('linkclick.aspx') ||
          complete.includes('/portals/0/')
        );
      } catch {
        return false;
      }
    }

    function resolveHref(anchor) {
      try {
        return new URL(
          anchor.getAttribute('href'),
          window.location.href
        ).href;
      } catch {
        return null;
      }
    }

    function validSubjectHeading(text) {
      const value = clean(text);

      if (!value) {
        return false;
      }

      if (value.length > 150) {
        return false;
      }

      if (/^(title|download|downloads)$/i.test(value)) {
        return false;
      }

      if (/past papers?/i.test(value)) {
        return false;
      }

      if (
        /national senior certificate.*examination/i.test(value)
      ) {
        return false;
      }

      return true;
    }

    /*
     * Search backwards through the DOM for the nearest
     * preceding heading.
     */
    function findNearestHeading(element) {
      let current = element;

      while (current && current !== document.body) {
        let sibling = current.previousElementSibling;

        while (sibling) {
          /*
           * Direct heading.
           */
          if (/^H[1-6]$/.test(sibling.tagName)) {
            const value = clean(sibling.textContent);

            if (validSubjectHeading(value)) {
              return value;
            }
          }

          /*
           * Heading somewhere inside a preceding container.
           */
          const headings = sibling.querySelectorAll?.(
            'h1, h2, h3, h4, h5, h6'
          );

          if (headings?.length) {
            for (
              let i = headings.length - 1;
              i >= 0;
              i -= 1
            ) {
              const value = clean(
                headings[i].textContent
              );

              if (validSubjectHeading(value)) {
                return value;
              }
            }
          }

          sibling = sibling.previousElementSibling;
        }

        current = current.parentElement;
      }

      return null;
    }

    const records = [];

    /*
     * --------------------------------------------------------
     * TABLE-BASED PAGES
     *
     * DBE uses tables extensively, especially older pages.
     * --------------------------------------------------------
     */

    for (const row of document.querySelectorAll('tr')) {
      const links = Array.from(
        row.querySelectorAll('a[href]')
      );

      if (!links.length) {
        continue;
      }

      const possibleDocumentLinks = links.filter(
        (anchor) => {
          const href = resolveHref(anchor);

          if (!href) {
            return false;
          }

          return (
            officialUrl(href) &&
            (
              documentUrl(href) ||
              /^download$/i.test(
                clean(anchor.textContent)
              )
            )
          );
        }
      );

      if (!possibleDocumentLinks.length) {
        continue;
      }

      /*
       * Prefer the anchor explicitly labelled Download.
       */
      let documentAnchor =
        possibleDocumentLinks.find((anchor) =>
          /^download$/i.test(
            clean(anchor.textContent)
          )
        );

      /*
       * Otherwise use a link that itself looks like a document.
       */
      if (!documentAnchor) {
        documentAnchor =
          possibleDocumentLinks.find((anchor) =>
            documentUrl(resolveHref(anchor))
          );
      }

      if (!documentAnchor) {
        continue;
      }

      const downloadUrl = resolveHref(documentAnchor);

      if (
        !downloadUrl ||
        !officialUrl(downloadUrl)
      ) {
        continue;
      }

      /*
       * Try to locate a useful title.
       */
      let title = null;

      const titleAnchor = links.find((anchor) => {
        if (anchor === documentAnchor) {
          return false;
        }

        const text = clean(anchor.textContent);

        return (
          text &&
          !/^download$/i.test(text)
        );
      });

      if (titleAnchor) {
        title = clean(titleAnchor.textContent);
      }

      if (!title) {
        const cells = Array.from(
          row.querySelectorAll('td, th')
        );

        for (const cell of cells) {
          const value = clean(cell.textContent);

          if (
            value &&
            !/^title$/i.test(value) &&
            !/^download$/i.test(value)
          ) {
            title = value;
            break;
          }
        }
      }

      /*
       * Sometimes the Download link itself contains the title.
       */
      if (!title) {
        const downloadText = clean(
          documentAnchor.textContent
        );

        if (
          downloadText &&
          !/^download$/i.test(downloadText)
        ) {
          title = downloadText;
        }
      }

      if (!title) {
        title = 'Untitled document';
      }

      const subject =
        findNearestHeading(row) || 'Unknown';

      records.push({
        subject,
        title,
        downloadUrl
      });
    }

    /*
     * --------------------------------------------------------
     * NON-TABLE FALLBACK
     *
     * Some DBE pages use normal paragraphs/lists instead.
     * --------------------------------------------------------
     */

    for (const anchor of document.querySelectorAll(
      'a[href]'
    )) {
      if (anchor.closest('tr')) {
        continue;
      }

      const href = resolveHref(anchor);

      if (!href) {
        continue;
      }

      if (!officialUrl(href)) {
        continue;
      }

      const anchorText = clean(anchor.textContent);

      const mayBeDocument =
        documentUrl(href) ||
        /^download$/i.test(anchorText);

      if (!mayBeDocument) {
        continue;
      }

      /*
       * Ignore obviously irrelevant site resources.
       */
      if (
        /\.(jpg|jpeg|png|gif|svg|css|js)$/i.test(
          new URL(href).pathname
        )
      ) {
        continue;
      }

      const container =
        anchor.closest(
          'li, p, div, section, article'
        ) || anchor.parentElement;

      let title = anchorText;

      if (
        !title ||
        /^download$/i.test(title)
      ) {
        if (container) {
          const candidateLinks = Array.from(
            container.querySelectorAll(
              'a[href]'
            )
          );

          const titleLink = candidateLinks.find(
            (candidate) => {
              if (candidate === anchor) {
                return false;
              }

              const value = clean(
                candidate.textContent
              );

              return (
                value &&
                !/^download$/i.test(value)
              );
            }
          );

          if (titleLink) {
            title = clean(titleLink.textContent);
          }
        }
      }

      if (
        !title ||
        /^download$/i.test(title)
      ) {
        const containerText = clean(
          container?.textContent
        );

        if (
          containerText &&
          containerText.length < 300
        ) {
          title = containerText.replace(
            /\bdownload\b/gi,
            ''
          );

          title = clean(title);
        }
      }

      if (!title) {
        title = 'Untitled document';
      }

      const subject =
        findNearestHeading(
          container || anchor
        ) || 'Unknown';

      records.push({
        subject,
        title,
        downloadUrl: href
      });
    }

    /*
     * Remove duplicates generated by fallback logic.
     */
    const unique = new Map();

    for (const record of records) {
      const key = [
        record.subject,
        record.title,
        record.downloadUrl
      ].join('|');

      if (!unique.has(key)) {
        unique.set(key, record);
      }
    }

    return [...unique.values()];
  });
}

/*
 * ------------------------------------------------------------
 * Try resolving LinkClick.aspx URLs
 * ------------------------------------------------------------
 */

async function resolvePdfUrl(
  request,
  originalUrl
) {
  if (!RESOLVE_LINKCLICK_URLS) {
    return isDirectPdfUrl(originalUrl)
      ? originalUrl
      : null;
  }

  if (isDirectPdfUrl(originalUrl)) {
    return originalUrl;
  }

  if (
    !originalUrl
      .toLowerCase()
      .includes('linkclick.aspx')
  ) {
    if (
      originalUrl
        .toLowerCase()
        .includes('/portals/0/')
    ) {
      return originalUrl;
    }

    return null;
  }

  try {
    /*
     * HEAD normally follows redirects without downloading
     * the entire PDF.
     */
    const response = await request.head(
      originalUrl,
      {
        failOnStatusCode: false,
        timeout: 20_000,
        maxRedirects: 10
      }
    );

    const finalUrl = response.url();

    const contentType =
      response.headers()['content-type'] || '';

    if (
      /application\/pdf/i.test(contentType) ||
      isDirectPdfUrl(finalUrl) ||
      finalUrl.toLowerCase().includes('/portals/0/')
    ) {
      return finalUrl;
    }

    /*
     * If there was at least a useful redirect, keep it.
     */
    if (
      finalUrl &&
      finalUrl !== originalUrl &&
      isOfficialEducationUrl(finalUrl)
    ) {
      return finalUrl;
    }

    return null;
  } catch {
    return null;
  }
}

/*
 * ------------------------------------------------------------
 * Save files
 * ------------------------------------------------------------
 */

async function saveResults(records, errors) {
  await fs.writeFile(
    OUTPUT_FILE,
    JSON.stringify(records, null, 2),
    'utf8'
  );

  await fs.writeFile(
    ERROR_FILE,
    JSON.stringify(errors, null, 2),
    'utf8'
  );
}

/*
 * ------------------------------------------------------------
 * Main
 * ------------------------------------------------------------
 */

async function main() {
  console.log('');
  console.log('======================================');
  console.log(' South African DBE Past Paper Scraper');
  console.log('======================================');
  console.log('');

  let browser;

  const allRecords = [];
  const errors = [];

  try {
    browser = await chromium.launch({
      headless: true
    });
  } catch (error) {
    console.error('');
    console.error(
      'Unable to start Chromium.'
    );

    console.error(
      'Run the following command first:'
    );

    console.error('');
    console.error(
      'npx playwright install chromium'
    );
    console.error('');

    throw error;
  }

  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/131.0.0.0 Safari/537.36',
    viewport: {
      width: 1440,
      height: 1000
    },
    locale: 'en-ZA'
  });

  const page = await context.newPage();

  try {
    console.log(
      'Step 1: Finding examination pages...'
    );
    console.log('');

    let examinationPages;

    try {
      examinationPages =
        await getExaminationPages(page);
    } catch (error) {
      throw new Error(
        `Could not load the DBE main page: ${error.message}`
      );
    }

    if (!examinationPages.length) {
      throw new Error(
        'Zero examination pages were found. ' +
        'The DBE page structure may have changed.'
      );
    }

    /*
     * Add metadata to examination pages.
     */
    examinationPages =
      examinationPages.map((item) => ({
        ...item,
        year: extractYear(item.examination),
        session: extractSession(
          item.examination
        )
      }));

    /*
     * Newest first.
     */
    examinationPages.sort((a, b) => {
      return (b.year || 0) - (a.year || 0);
    });

    console.log(
      `Found ${examinationPages.length} examination pages.`
    );

    console.log('');

    /*
     * --------------------------------------------------------
     * Scrape every year/session page
     * --------------------------------------------------------
     */

    for (
      let index = 0;
      index < examinationPages.length;
      index += 1
    ) {
      const examPage =
        examinationPages[index];

      console.log(
        `[${index + 1}/${examinationPages.length}]`
      );

      console.log(
        `Exam: ${examPage.examination}`
      );

      console.log(
        `URL:  ${examPage.url}`
      );

      try {
        const documents =
          await extractDocumentsFromPage(
            page,
            examPage
          );

        console.log(
          `   Documents found: ${documents.length}`
        );

        for (
          let docIndex = 0;
          docIndex < documents.length;
          docIndex += 1
        ) {
          const document =
            documents[docIndex];

          const metadataText = [
            document.subject,
            document.title,
            examPage.examination
          ].join(' ');

          let resolvedPdfUrl = null;

          if (
            RESOLVE_LINKCLICK_URLS
          ) {
            resolvedPdfUrl =
              await resolvePdfUrl(
                context.request,
                document.downloadUrl
              );

            await sleep(REDIRECT_DELAY);
          }

          allRecords.push({
            year:
              examPage.year ||
              extractYear(metadataText),

            session:
              examPage.session ||
              extractSession(metadataText),

            examination:
              examPage.examination,

            examinationPageUrl:
              examPage.url,

            subject:
              normalizeText(
                document.subject
              ),

            title:
              normalizeText(
                document.title
              ),

            language:
              detectLanguage(
                metadataText
              ),

            paperNumber:
              detectPaperNumber(
                metadataText
              ),

            documentType:
              detectDocumentType(
                metadataText
              ),

            downloadUrl:
              document.downloadUrl,

            resolvedPdfUrl
          });
        }
      } catch (error) {
        console.error(
          `   ERROR: ${error.message}`
        );

        errors.push({
          examination:
            examPage.examination,

          examinationPageUrl:
            examPage.url,

          error: error.message
        });
      }

      /*
       * Save a checkpoint after every exam page.
       *
       * This means you do not lose everything if the scraper
       * is interrupted halfway.
       */
      const checkpoint =
        uniqueBy(
          allRecords,
          (record) =>
            `${record.examination}|${record.subject}|${record.title}|${record.downloadUrl}`
        );

      await saveResults(
        checkpoint,
        errors
      );

      await sleep(PAGE_DELAY);

      console.log('');
    }

    /*
     * --------------------------------------------------------
     * Final duplicate removal
     * --------------------------------------------------------
     */

    const finalRecords =
      uniqueBy(
        allRecords,
        (record) =>
          [
            record.year,
            record.examination,
            record.subject,
            record.title,
            record.downloadUrl
          ].join('|')
      );

    /*
     * --------------------------------------------------------
     * Sort output
     * --------------------------------------------------------
     */

    finalRecords.sort((a, b) => {
      const yearDifference =
        (b.year || 0) - (a.year || 0);

      if (yearDifference !== 0) {
        return yearDifference;
      }

      const sessionDifference =
        String(a.session || '').localeCompare(
          String(b.session || '')
        );

      if (sessionDifference !== 0) {
        return sessionDifference;
      }

      const subjectDifference =
        String(a.subject || '').localeCompare(
          String(b.subject || '')
        );

      if (subjectDifference !== 0) {
        return subjectDifference;
      }

      return String(
        a.title || ''
      ).localeCompare(
        String(b.title || '')
      );
    });

    await saveResults(
      finalRecords,
      errors
    );

    console.log('');
    console.log('======================================');
    console.log(' Scrape complete');
    console.log('======================================');

    console.log(
      `Examination pages: ${examinationPages.length}`
    );

    console.log(
      `Documents:         ${finalRecords.length}`
    );

    console.log(
      `Errors:            ${errors.length}`
    );

    console.log('');
    console.log(
      `Output: ${OUTPUT_FILE}`
    );

    console.log(
      `Errors: ${ERROR_FILE}`
    );

    console.log('');

    if (!finalRecords.length) {
      console.warn(
        'WARNING: Zero documents were extracted.'
      );

      console.warn(
        'The DBE website structure may have changed.'
      );
    }
  } finally {
    await context.close();
    await browser.close();
  }
}

main().catch((error) => {
  console.error('');
  console.error('SCRAPER FAILED');
  console.error(error);
  console.error('');

  process.exitCode = 1;
});
