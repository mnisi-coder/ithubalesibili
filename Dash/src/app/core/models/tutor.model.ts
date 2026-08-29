export interface SubjectOption { id: number; name: string; slug: string; }
export interface TutorSubject { id: number; name: string; slug: string; levels: string[]; }
export interface TutorQualification { id: number; qualificationName: string; institutionName: string; yearCompleted: number | null; verificationStatus: string; isPublic: boolean; }

export interface TutorProfile {
  id: number; slug: string; displayName: string; headline: string | null; profileDescription: string | null;
  teachingApproach: string | null; profileImagePath: string | null; yearsExperience: number | null;
  province: string | null; city: string | null; area: string | null; offersOnline: boolean; offersInPerson: boolean;
  travelRadiusKm: number | null; hourlyRate: number | null; rateNote: string | null; languages: string[]; availability: string[];
  publicWhatsapp: string | null; publicPhone: string | null; publicEmail: string | null; contactPreference: string | null;
  contactConsent: boolean; verificationStatus: string; reviewFeedback: string | null; isPublished: boolean;
  submittedAt: string | null; approvedAt: string | null; completionPercentage: number;
  subjects: TutorSubject[]; qualifications: TutorQualification[];
}

export interface AdminTutorSummary {
  id: number; userId: number; slug: string; displayName: string; accountEmail: string; province: string | null;
  city: string | null; subjects: TutorSubject[]; levels: string[]; verificationStatus: string; isPublished: boolean;
  submittedAt: string | null; profileCompletion: number;
}

export interface AdminTutor extends Omit<TutorProfile, 'completionPercentage'> {
  userId: number; accountEmail: string; adminNotes: string | null;
}
