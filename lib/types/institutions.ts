export type InstitutionEntityKind = "university" | "college";

export type UniversityCategory =
  | "Central Universities"
  | "State Universities"
  | "Private Universities"
  | "Deemed Universities"
  | "Open & Online Universities";

export type CollegeCategory =
  | "Government Colleges"
  | "Private Colleges"
  | "Autonomous Colleges"
  | "Engineering Colleges"
  | "Management Institutes"
  | "Medical Colleges"
  | "Other Recognized Institutions";

export type InstitutionCategory = UniversityCategory | CollegeCategory;

export type CourseCategory =
  | "Engineering"
  | "Management"
  | "Computer Applications"
  | "Science"
  | "Commerce"
  | "Arts and Humanities"
  | "Law"
  | "Medical and Healthcare"
  | "Pharmacy"
  | "Education"
  | "Design"
  | "Agriculture"
  | "Diploma and Vocational"
  | "Other Professional Programmes";

export type DegreeLevel =
  | "Certificate"
  | "Diploma"
  | "Undergraduate"
  | "Postgraduate"
  | "Doctoral"
  | "Professional";

export type VerificationTier = "official-verified" | "third-party-aicte-mirror" | "demo";

export interface NormalizedProgramme {
  id: string;
  name: string;
  slug: string;
  category: CourseCategory;
  level: DegreeLevel;
  mode: string;
  specialization: string;
  intake?: number;
  admissionUrl?: string;
  sourceUrl?: string;
  lastVerified: string;
}

export interface IndianInstitution {
  id: string;
  aisheCode?: string;
  aicteId?: string;
  name: string;
  slug: string;
  entityKind: InstitutionEntityKind;
  institutionType: string;
  category: InstitutionCategory;
  parentUniversity?: string;
  parentUniversitySlug?: string;
  state: string;
  stateSlug: string;
  city: string;
  district: string;
  address?: string;
  pinCode?: string;
  websiteUrl?: string;
  admissionsUrl?: string;
  logoUrl?: string;
  establishedYear?: number;
  recognitionStatus: string;
  dataSource: string;
  verificationTier: VerificationTier;
  lastVerified: string;
  demo: boolean;
  partner: boolean;
  modes: string[];
  overview: string;
  programmes: NormalizedProgramme[];
  courseCategories: CourseCategory[];
  degreeLevels: DegreeLevel[];
}

export interface SyncMeta {
  syncedAt: string;
  upstreamTimestamp: string;
  sourceName: string;
  sourceUrl: string;
  rawRecordsReceived: number;
  deduplicatedCount: number;
  universitiesCount: number;
  collegesCount: number;
  statesCount: number;
}
