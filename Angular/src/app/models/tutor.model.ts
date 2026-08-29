export interface TutorSubject {
  id: number;
  name: string;
  slug: string;
  levels: string[];
}

export interface TutorQualification {
  id: number;
  qualificationName: string;
  institutionName: string;
  yearCompleted: number | null;
  verified: boolean;
}

export interface TutorContact {
  whatsappUrl?: string;
  phone?: string;
  email?: string;
  preference?: 'WHATSAPP' | 'PHONE' | 'EMAIL';
}

export interface PublicTutor {
  id: number;
  slug: string;
  displayName: string;
  headline: string | null;
  profileImageUrl: string | null;
  yearsExperience: number | null;
  province: string | null;
  city: string | null;
  area: string | null;
  offersOnline: boolean;
  offersInPerson: boolean;
  travelRadiusKm: number | null;
  hourlyRate: number | null;
  rateNote: string | null;
  subjects: TutorSubject[];
  levels: string[];
  verifiedProfile: boolean;
  contact: TutorContact;
  profileDescription?: string | null;
  teachingApproach?: string | null;
  languages?: string[];
  availability?: string[];
  qualifications?: TutorQualification[];
}

export interface TutorFilters {
  q?: string;
  subject?: string;
  province?: string;
  city?: string;
  area?: string;
  mode?: string;
  level?: string;
  minRate?: number | null;
  maxRate?: number | null;
  sort?: string;
  page?: number;
  pageSize?: number;
}

export interface TutorListResult {
  items: PublicTutor[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SubjectOption {
  id: number;
  name: string;
  slug: string;
}
