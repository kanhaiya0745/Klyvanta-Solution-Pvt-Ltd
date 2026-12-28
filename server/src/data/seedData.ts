// Canonical dataset extracted strictly from https://klyvantasolutionpvtltd.com/
// Used to seed MySQL (`npm run db:init`) and serve read-only preview data when MySQL is offline.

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
  source: 'mysql' | 'snapshot';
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

export const QUOTE_SERVICE_OPTIONS = [
  'MES Services',
  'GeM Portal Services',
  'Split / window AC',
  'Ductable AC',
  'VRF / VRV system',
  'Chiller',
  'Electrical work',
  'AMC / maintenance',
  'Other',
] as const;

export const CANONICAL_SITE_DATA: Omit<SiteDataPayload, 'source'> = {
  company: {
    name: 'Klyvanta Solution Pvt Ltd',
    legalName: 'Klyvanta Solution Private Limited',
    tagline: 'Complete AC & HVAC Solutions',
    motto: 'Innovating Today, Empowering Tomorrow.',
    registrationNote: 'Registered company (MCA approved)',
    cin: 'U43229HR2026PTC152825',
    gstin: '06AANCK4103G1ZR',
    pan: 'AANCK4103G',
    tan: 'RTKK14957F',
    heroHeading: 'Complete cooling solutions, designed and installed right.',
    heroSubheading:
      'From a single split AC to VRF and chiller plants, Klyvanta Solution handles design, supply, installation, electrical work and after-sales service under one roof.',
    aboutHeading: 'Comfort engineered by people who care about the details',
    aboutParagraph1:
      'Klyvanta Solution Pvt Ltd is a registered company (MCA approved) that provides air conditioning and electrical services for homes, offices, shops and industries.',
    aboutParagraph2:
      'We started with a simple idea: a cooling system should be planned properly, installed neatly and supported long after the job is done. Our team studies your space, recommends the right capacity and brand, and takes care of everything from ducting and piping to wiring and commissioning.',
    footerSummary:
      'Klyvanta Solution Pvt Ltd designs, supplies, installs and maintains air conditioning and electrical systems for homes, offices and industries. Our team focuses on right-sized systems, neat workmanship and dependable after-sales support.',
    address:
      'Registered Office: F3/B/7 SDV Lakkarpur, Gurukul Indraprashtha, Faridabad Haryana - 121003',
    email: 'klyvantasolutionpvtltd@gmail.com',
    workingHours: 'Mon - Sat, 9:00 AM - 7:00 PM',
    whatsappUrl:
      'https://wa.me/918882527986?text=Hi%20Klyvanta%2C%20I%20need%20an%20AC%20%2F%20HVAC%20quote.',
    phones: [
      { displayNumber: '+91 88825 27986', telHref: 'tel:+918882527986', isPrimary: true },
      { displayNumber: '+91 99909 65184', telHref: 'tel:+919990965184', isPrimary: false },
      { displayNumber: '+91 95604 04881', telHref: 'tel:+919560404881', isPrimary: false },
    ],
  },
  pillars: [
    {
      slug: 'mission',
      title: 'Our mission',
      description:
        'Deliver efficient, reliable and economical HVAC and electrical solutions with honest advice and clean workmanship.',
    },
    {
      slug: 'approach',
      title: 'Our approach',
      description:
        'Right-sized systems, certified technicians, transparent pricing and quick response when you need us.',
    },
    {
      slug: 'promise',
      title: 'Our promise',
      description:
        'We stand behind every installation with proper commissioning, warranty support and maintenance plans.',
    },
  ],
  services: [
    {
      slug: 'mes-services',
      title: 'MES Services',
      category: 'Government & Institutional',
      shortDescription:
        'Delivering MES Services for the last 6 years, covering air conditioning, HVAC and electrical works.',
      iconName: 'ShieldCheck',
      imageUrl: '/images/hvac/mes-services.jpg',
      featuredOnHome: true,
      inquiryOption: 'MES Services',
    },
    {
      slug: 'gem-portal-services',
      title: 'GeM Portal Services',
      category: 'Government & Institutional',
      shortDescription:
        'Working on the GeM Portal for the last 5 years, delivering air conditioning, HVAC and electrical solutions.',
      iconName: 'BadgeCheck',
      imageUrl: '/images/hvac/gem-portal.jpg',
      featuredOnHome: true,
      inquiryOption: 'GeM Portal Services',
    },
    {
      slug: 'split-window-ac',
      title: 'Split and window AC',
      category: 'Cooling & Heating',
      shortDescription:
        'Supply, installation and relocation of split, window, cassette and tower ACs for homes and offices.',
      iconName: 'Snowflake',
      imageUrl: '/images/hvac/split-ac-room.jpg',
      featuredOnHome: true,
      inquiryOption: 'Split / window AC',
    },
    {
      slug: 'ductable-ac',
      title: 'Ductable AC',
      category: 'Cooling & Heating',
      shortDescription:
        'Concealed ducted cooling with neat ceiling finish and even air distribution.',
      iconName: 'Building2',
      imageUrl: '/images/hvac/ductable-ceiling.jpg',
      featuredOnHome: true,
      inquiryOption: 'Ductable AC',
    },
    {
      slug: 'vrf-vrv-systems',
      title: 'VRF / VRV systems',
      category: 'Cooling & Heating',
      shortDescription:
        'One outdoor unit serving many indoor units. Efficient and flexible for buildings.',
      iconName: 'Fan',
      imageUrl: '/images/hvac/hero-vrf-rooftop.jpg',
      featuredOnHome: true,
      inquiryOption: 'VRF / VRV system',
    },
    {
      slug: 'chillers-and-plants',
      title: 'Chillers and plants',
      category: 'Cooling & Heating',
      shortDescription:
        'Air-cooled and water-cooled chiller systems for commercial and industrial loads.',
      iconName: 'Factory',
      imageUrl: '/images/hvac/chiller-plant.jpg',
      featuredOnHome: true,
      inquiryOption: 'Chiller',
    },
    {
      slug: 'ventilation-fresh-air',
      title: 'Ventilation and fresh air',
      category: 'Air Quality & Cold Chain',
      shortDescription:
        'Basement, kitchen and exhaust ventilation for healthy, safe indoor air.',
      iconName: 'Wind',
      imageUrl: '/images/hvac/hero-commercial.jpg',
      featuredOnHome: true,
      inquiryOption: 'Other',
    },
    {
      slug: 'air-purifiers-clean-rooms',
      title: 'Air purifiers and clean rooms',
      category: 'Air Quality & Cold Chain',
      shortDescription:
        'Improve indoor air quality with duct-mounted purification and clean-air rooms.',
      iconName: 'ShieldCheck',
      imageUrl: '/images/hvac/ductable-ceiling.jpg',
      featuredOnHome: true,
      inquiryOption: 'Other',
    },
    {
      slug: 'cold-storage',
      title: 'Cold storage',
      category: 'Air Quality & Cold Chain',
      shortDescription:
        'Design and installation of cold rooms and deep-freeze systems.',
      iconName: 'ThermometerSnowflake',
      imageUrl: '/images/hvac/cold-storage.jpg',
      featuredOnHome: false,
      inquiryOption: 'Other',
    },
    {
      slug: 'electrical-work',
      title: 'Electrical work',
      category: 'Electrical & Maintenance',
      shortDescription:
        'Wiring, panels, power supply for AC loads and complete electrical installation.',
      iconName: 'Zap',
      imageUrl: '/images/hvac/electrical-work.jpg',
      featuredOnHome: false,
      inquiryOption: 'Electrical work',
    },
    {
      slug: 'amc-and-repair',
      title: 'AMC and repair',
      category: 'Electrical & Maintenance',
      shortDescription:
        'Annual maintenance, gas refilling, breakdown repair and spare parts support.',
      iconName: 'Wrench',
      imageUrl: '/images/hvac/amc-repair.jpg',
      featuredOnHome: false,
      inquiryOption: 'AMC / maintenance',
    },
  ],
  footerServices: [
    'MES Services (Last 6 Years)',
    'GeM Portal Services (Last 5 Years)',
    'Design, Supply & Installation of Residential and Commercial AC',
    'VRV/VRF Air Conditioning Services',
    'Ductable & Split AC Installation',
    'Chiller Installation & Plant Rooms',
    'Basement & Kitchen Ventilation Systems',
    'Cold Storage & Deep Freezer Systems',
    'Electrical Work & Wiring',
    'After-Sales HVAC Maintenance & Support',
  ],
  amcPlans: [
    'Annual Maintenance Contract (AMC)',
    'Comprehensive AMC (CAMC)',
    'Split/Cassette/Tower AC AMC',
    'Ductable AC AMC',
    'VRV/VRF AMC',
    'Chiller AMC',
  ],
  stats: [
    { slug: 'projects-completed', metricValue: 500, suffix: '+', label: 'Projects completed' },
    { slug: 'skilled-technicians', metricValue: 50, suffix: '+', label: 'Skilled technicians' },
    { slug: 'years-experience', metricValue: 10, suffix: '+', label: 'Years of experience' },
    { slug: 'service-support', metricValue: 100, suffix: '%', label: 'Service support' },
  ],
  whyChoose: [
    {
      slug: 'certified-team',
      title: 'Certified team',
      description: 'Trained technicians who follow proper installation standards.',
      iconName: 'BadgeCheck',
    },
    {
      slug: 'single-window',
      title: 'Single-window service',
      description: 'AC and electrical work handled by one accountable team.',
      iconName: 'Layers',
    },
    {
      slug: 'transparent-pricing',
      title: 'Transparent pricing',
      description: 'Clear quotes with no surprise charges.',
      iconName: 'ReceiptText',
    },
    {
      slug: 'quick-response',
      title: 'Quick response',
      description: 'Fast support for breakdowns and service calls.',
      iconName: 'Clock3',
    },
    {
      slug: 'energy-efficient',
      title: 'Energy efficient',
      description: 'Right-sized systems that keep power bills in check.',
      iconName: 'Leaf',
    },
    {
      slug: 'warranty-support',
      title: 'Warranty and support',
      description: 'Backed by warranty and maintenance plans.',
      iconName: 'ShieldCheck',
    },
  ],
  processSteps: [
    {
      stepNumber: 1,
      title: 'Site survey',
      description: 'We visit, measure and understand your load, layout and budget.',
      iconName: 'Ruler',
    },
    {
      stepNumber: 2,
      title: 'Design and quote',
      description: 'You receive a clear proposal with the right equipment and pricing.',
      iconName: 'ClipboardList',
    },
    {
      stepNumber: 3,
      title: 'Installation',
      description: 'Our team installs, wires and tests with minimal disruption.',
      iconName: 'HardHat',
    },
    {
      stepNumber: 4,
      title: 'Support and AMC',
      description: 'Regular servicing and quick repairs keep your system efficient.',
      iconName: 'Headphones',
    },
  ],
  directors: [
    {
      slug: 'ramjanm-sahu',
      name: 'Ramjanm Sahu',
      role: 'Founder & Managing Director',
      qualification: 'Diploma in Electrical Engineering',
      bio: 'Specializes in VRF systems, chiller plants and complete air-conditioning solutions. He leads technical planning, project execution and delivery, coordinating teams to provide reliable HVAC solutions for government, private-sector and GeM projects.',
      photoUrl: '/images/directors/ram-janm-sahu.jpeg',
    },
    {
      slug: 'ashok-kumar',
      name: 'Ashok Kumar',
      role: 'Founder & Director',
      qualification: 'B.A. LL.B. (Taxation) and MBA in Finance',
      bio: 'Provides strategic oversight of financial planning, GST, ITR, TDS, accounts and compliance. He supports legal and regulatory coordination, strengthens corporate governance and promotes transparent financial operations, with filings handled by authorised professionals.',
      photoUrl: '/images/directors/ashok-kumar-sahu.jpeg',
    },
    {
      slug: 'krishna-kanhaiya',
      name: 'Krishna Kanhaiya',
      role: 'Founder & Executive Director',
      qualification: 'MCA',
      bio: 'With an MCA and over three years of experience at R.J. Refrigeration & Air Conditioning, Krishna manages administration, documentation, records and internal coordination. He supports day-to-day operations, streamlines office processes and helps teams stay organised for efficient business operations.',
      photoUrl: '/images/directors/krishna-kanhaiya.jpeg',
    },
    {
      slug: 'advocate-shivani-singh',
      name: 'Advocate Shivani Singh',
      role: 'Chief Legal Officer',
      qualification: 'B.Sc. in Mathematics, LL.B. and LL.M. in Corporate and Finance',
      bio: 'She brings legal knowledge and professional advocacy experience to the company. She oversees legal affairs, regulatory compliance, contract review and documentation, while providing legal guidance to support corporate governance and responsible business operations.',
      photoUrl: '/images/directors/shivani-singh.jpeg',
    },
  ],
  spacesServed: [
    { slug: 'homes-apartments', label: 'Homes and apartments', iconName: 'Home' },
    { slug: 'offices', label: 'Offices', iconName: 'Building2' },
    { slug: 'shops-showrooms', label: 'Shops and showrooms', iconName: 'Store' },
    { slug: 'restaurants-cafes', label: 'Restaurants and cafes', iconName: 'UtensilsCrossed' },
    { slug: 'hotels-banquets', label: 'Hotels and banquets', iconName: 'Hotel' },
    { slug: 'hospitals-clinics', label: 'Hospitals and clinics', iconName: 'Stethoscope' },
    { slug: 'factories-warehouses', label: 'Factories and warehouses', iconName: 'Warehouse' },
    { slug: 'schools-institutes', label: 'Schools and institutes', iconName: 'GraduationCap' },
  ],
  testimonials: [
    {
      slug: 'mohan-rathore',
      clientName: 'Mohan Rathore',
      location: 'New Delhi',
      quote:
        'Professional HVAC service, strong coordination and responsive support from a technically knowledgeable team.',
      avatarUrl: '/images/testimonials/customer-delhi.png',
    },
    {
      slug: 'priya-mehta',
      clientName: 'Priya Mehta',
      location: 'Faridabad, Haryana',
      quote:
        'A helpful, responsive team that delivered quality installation and commendable customer support.',
      avatarUrl: '/images/testimonials/customer-faridabad.png',
    },
    {
      slug: 'rameshwar-mali',
      clientName: 'Rameshwar Mali',
      location: 'Noida, Uttar Pradesh',
      quote:
        'Reliable HVAC service, clear communication and support throughout the process.',
      avatarUrl: '/images/testimonials/customer-noida.png',
    },
  ],
  faqs: [
    {
      slug: 'ac-capacity',
      question: 'How do I choose the right AC capacity?',
      answer:
        'It depends on room size, sun exposure, occupancy and equipment. We do a site survey and recommend the capacity that cools well without wasting power.',
    },
    {
      slug: 'amc-contracts',
      question: 'Do you offer annual maintenance contracts (AMC)?',
      answer:
        'Yes. We offer AMC and comprehensive AMC plans for split, ductable, VRF and chiller systems.',
    },
    {
      slug: 'electrical-work',
      question: 'Can you handle the electrical work too?',
      answer:
        'Yes. We do wiring, panels, power points and load planning, so one team manages the whole job.',
    },
    {
      slug: 'project-start',
      question: 'How soon can you start after I approve the quote?',
      answer:
        'Timelines depend on the project size. We share a clear schedule in the quote.',
    },
  ],
  jobOpenings: [
    {
      slug: 'hvac-engineer-chief-engineer',
      title: 'HVAC Engineer / Chief Engineer',
      department: 'Engineering',
      location: 'Faridabad, Haryana',
      iconName: 'Wrench',
      eligibilityHeading: 'Eligibility & Qualifications',
      eligibility: [
        "Diploma or Bachelor's degree in Electrical or Mechanical Engineering.",
        'Knowledge of HVAC and VRF/VRV systems.',
        'Understanding of cassette, window, split and ductable AC systems.',
        'Knowledge of HVAC installation, maintenance and troubleshooting.',
        'Relevant industry experience preferred.',
      ],
      skills: [
        'Technical and problem-solving abilities, with knowledge of HVAC equipment and systems.',
        'Good communication and coordination skills.',
        'Team management and leadership abilities.',
        'Willingness to work on project sites.',
      ],
      experienceNote: null,
    },
    {
      slug: 'accounts-executive',
      title: 'Accounts Executive',
      department: 'Accounts & Finance',
      location: 'Faridabad, Haryana',
      iconName: 'Calculator',
      eligibilityHeading: 'Eligibility & Qualifications',
      eligibility: [
        'B.Com, M.Com or a relevant accounting qualification.',
        'Knowledge of GST, TDS and Income Tax.',
        'Understanding of PF, ESI and statutory compliance.',
        'Knowledge of accounting software and MS Excel.',
        'Relevant accounting experience preferred.',
      ],
      skills: [
        'Financial record management, accounting and bookkeeping.',
        'Knowledge of GST returns and TDS.',
        'Bank reconciliation.',
        'Accuracy and attention to detail.',
      ],
      experienceNote: null,
    },
    {
      slug: 'ac-technician',
      title: 'AC Technician',
      department: 'Technical & Maintenance',
      location: 'Faridabad, Haryana',
      iconName: 'Snowflake',
      eligibilityHeading: 'Eligibility & Requirements',
      eligibility: [
        'No specific educational qualification required.',
        'Practical experience in air-conditioning work is required.',
        'Knowledge of split, window and cassette AC systems.',
        'Experience in AC installation, servicing and repair.',
        'Basic understanding of AC maintenance and troubleshooting.',
        'Commercial or industrial AC experience is an advantage.',
      ],
      skills: [
        'Hands-on technical knowledge of air-conditioning systems.',
        'Ability to install, repair and maintain AC units.',
        'Knowledge of basic tools and equipment.',
        'Hardworking and responsible attitude.',
        'Ability to work independently and as part of a team.',
      ],
      experienceNote: 'Experienced candidates preferred.',
    },
  ],
  careerBenefits: [
    'Professional working environment.',
    'Opportunities for learning, development and career growth.',
    'Collaborative and supportive team.',
    'Exposure to HVAC projects and business operations.',
  ],
  careerEmailSubjects: [
    'Application for HVAC Engineer',
    'Application for Chief Engineer',
    'Application for Accounts Executive',
    'Application for AC Technician – Faridabad',
  ],
  quoteServiceOptions: [...QUOTE_SERVICE_OPTIONS],
};
