export type FacultyType = 'IT' | 'Business' | 'Law' | 'Engineering' | 'Education' | 'HR';

export type QualificationLevel = 'Higher Certificate' | 'Diploma' | 'Bachelor Degree' | 'Honours Degree' | 'Postgraduate';

export type StudyMode = 'Full-Time (On-Campus)' | 'Distance / Online' | 'Blended Learning';

export interface Module {
  code: string;
  name: string;
  credits: number;
  semester: 1 | 2;
}

export interface Programme {
  id: string;
  title: string;
  faculty: FacultyType;
  facultyName: string;
  qualificationLevel: QualificationLevel;
  nqfLevel: number;
  saqaId: string;
  durationYears: number;
  studyModes: StudyMode[];
  badge?: string;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  entryRequirements: {
    matricExemption: string;
    minimumAps: number;
    mathsRequirement: string;
    englishRequirement: string;
    otherRequirements?: string[];
  };
  yearlyModules: {
    year: number;
    modules: Module[];
  }[];
  careerOutcomes: string[];
  certificationsIncluded: string[];
  tuitionFees: {
    upfrontAnnual: number;
    monthlyInstallment: number;
    deposit: number;
  };
  image: string;
}

export interface Campus {
  id: string;
  name: string;
  city: string;
  province: string;
  address: string;
  phone: string;
  email: string;
  facilities: string[];
  coordinates: { lat: number; lng: number };
  image: string;
  virtualTourUrl: string;
  isMainCampus?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  programme: string;
  graduationYear: number;
  currentRole: string;
  company: string;
  companyLogo: string;
  avatar: string;
  quote: string;
  videoThumb?: string;
  videoUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'News' | 'Research' | 'Announcement' | 'Student Achievement';
  date: string;
  readTime: string;
  summary: string;
  content: string;
  image: string;
  author: string;
}

export interface UniversityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'Open Day' | 'Career Fair' | 'Graduation' | 'Workshop' | 'Webinar';
  description: string;
  image: string;
  rsvpOpen: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Admissions' | 'Fees & Bursaries' | 'Online Learning' | 'Campus Life' | 'International';
}

export interface ApplicationFormData {
  firstName: string;
  lastName: string;
  idNumber: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  nationality: string;
  highSchool: string;
  matricYear: string;
  mathsType: 'Pure Maths' | 'Mathematical Literacy' | 'Technical Maths' | 'None';
  apsScore: number;
  faculty: FacultyType;
  programmeId: string;
  campusId: string;
  studyMode: StudyMode;
  paymentPreference: 'Upfront' | 'Monthly Installments' | 'Bursary / NSFAS' | 'Employer Funded';
  agreedTerms: boolean;
}

export interface StudentPortalMock {
  studentId: string;
  name: string;
  programme: string;
  yearOfStudy: number;
  gpa: number;
  currentSemester: string;
  financialBalance: number;
  assignmentsDue: {
    id: string;
    courseCode: string;
    title: string;
    dueDate: string;
    status: 'Pending' | 'Submitted' | 'Graded';
  }[];
  recentGrades: {
    courseCode: string;
    courseName: string;
    grade: string;
    percentage: number;
  }[];
  todaySchedule: {
    time: string;
    subject: string;
    room: string;
    lecturer: string;
  }[];
}
