export interface PastPaperAppearance {
  session: string | null;
  examination: string;
  examinationPageUrl: string;
  title: string;
  sourceSubject: string;
  language: string | null;
  paperNumber: string | null;
  documentType: string;
}

export interface PastPaperDocument {
  id: string;
  title: string;
  subject: string;
  subjectSlug: string;
  year: number;
  session: string | null;
  sessions: string[];
  examination: string;
  documentType: string;
  documentTypeLabel: string;
  language: string | null;
  paperNumber: string | null;
  downloadUrl: string;
  resolvedPdfUrl: string | null;
  sourcePageUrl: string;
  appearances: PastPaperAppearance[];
}

export interface PastPaperPage {
  meta: {
    schemaVersion: string;
    subject: string;
    subjectSlug: string;
    year: number;
    totalDocuments: number;
    sourceName: string;
    sourceUrl: string;
  };
  data: PastPaperDocument[];
}
