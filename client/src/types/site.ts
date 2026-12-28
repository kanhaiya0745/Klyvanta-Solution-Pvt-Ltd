export interface CompanyPhone {
  displayNumber: string;
  telHref: string;
  isPrimary: boolean;
}

export interface CompanyProfile {
  name: string;
  legalName: string;
  tagline: string;
  motto: string;
  registrationNote: string;
  cin?: string;
  gstin?: string;
  pan?: string;
  tan?: string;
  heroHeading: string;
  heroSubheading: string;
  aboutHeading: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  footerSummary: string;
  address: string;
  email: string;
  workingHours: string;
  whatsappUrl: string;
  phones: CompanyPhone[];
}

export interface CompanyPillar {
  slug: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  iconName: string;
  imageUrl: string | null;
  featuredOnHome: boolean;
  inquiryOption: string;
}

export interface StatItem {
  slug: string;
  metricValue: number;
  suffix: string;
  label: string;
}

export interface WhyChooseItem {
  slug: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}

export interface DirectorItem {
  slug: string;
  name: string;
  role: string;
  qualification: string;
  bio: string;
  photoUrl: string;
}

export interface SpaceServedItem {
  slug: string;
  label: string;
  iconName: string;
}

export interface TestimonialItem {
  slug: string;
  clientName: string;
  location: string;
  quote: string;
  avatarUrl: string;
}

export interface FaqItem {
  slug: string;
  question: string;
  answer: string;
}

export interface JobOpeningItem {
  id?: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  iconName: string;
  eligibilityHeading: string;
  eligibility: string[];
  skills: string[];
  experienceNote: string | null;
}

export interface SiteDataPayload {
  source: 'mysql' | 'd1' | 'snapshot';
  company: CompanyProfile;
  pillars: CompanyPillar[];
  services: ServiceItem[];
  footerServices: string[];
  amcPlans: string[];
  stats: StatItem[];
  whyChoose: WhyChooseItem[];
  processSteps: ProcessStep[];
  directors: DirectorItem[];
  spacesServed: SpaceServedItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  jobOpenings: JobOpeningItem[];
  careerBenefits: string[];
  careerEmailSubjects: string[];
  quoteServiceOptions: string[];
}

export interface HealthResponse {
  status: string;
  service: string;
  adminAuthEnabled: boolean;
  emailNotificationsConfigured?: boolean;
  whatsappNotificationsConfigured?: boolean;
  notificationEmail?: string;
  db: {
    connected: boolean;
    database: string;
    host: string;
    port: number;
    error?: string;
  };
}

export interface QuoteEnquiryRecord {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  serviceRequired: string;
  message: string;
  sourcePage: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  emailStatus?: string;
  whatsappStatus?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CareerApplicationRecord {
  id: number;
  jobOpeningId: number | string | null;
  roleTitle: string;
  applicantName: string;
  phone: string;
  email: string;
  resumeUrl: string | null;
  experienceSummary: string;
  status: 'received' | 'shortlisted' | 'interviewing' | 'closed';
  emailStatus?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WeatherReading {
  temperature: number;
  humidity: number | null;
  windSpeedKmh: number | null;
  condition: string;
  location: string;
}
