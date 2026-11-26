import { Programme, Campus, Testimonial, NewsArticle, UniversityEvent, FAQItem, StudentPortalMock } from '../types';

export const PROGRAMMES_DATA: Programme[] = [
  {
    id: 'bsc-it',
    title: 'BSc in Information Technology',
    faculty: 'IT',
    facultyName: 'Faculty of Information Technology & Computer Science',
    qualificationLevel: 'Bachelor Degree',
    nqfLevel: 7,
    saqaId: '118201',
    durationYears: 3,
    studyModes: ['Full-Time (On-Campus)', 'Distance / Online', 'Blended Learning'],
    badge: 'Most Popular',
    featured: true,
    shortDescription: 'Master software engineering, cloud architecture, cybersecurity, and data analytics with built-in AWS & Cisco certifications.',
    fullDescription: 'The Bachelor of Science in Information Technology equips students with comprehensive expertise in computing, network engineering, cloud systems, and database architecture. Curriculum is directly aligned with leading industry partners including AWS Academy, Cisco Networking Academy, and Oracle.',
    entryRequirements: {
      matricExemption: 'National Senior Certificate (NSC) with Bachelor endorsement',
      minimumAps: 24,
      mathsRequirement: 'Mathematics Level 4 (50%+) OR Mathematical Literacy Level 6 (70%+)',
      englishRequirement: 'English Home/First Additional Language Level 4 (50%+)',
      otherRequirements: ['Computer Applications Technology (CAT) or IT recommended but not compulsory']
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'ITP101', name: 'Programming Fundamentals (C# & Python)', credits: 15, semester: 1 },
          { code: 'NET101', name: 'Network Fundamentals (Cisco CCNA 1)', credits: 15, semester: 1 },
          { code: 'DBS101', name: 'Database Design & SQL Fundamentals', credits: 15, semester: 2 },
          { code: 'WEB101', name: 'Web Development & UI Design', credits: 15, semester: 2 },
        ]
      },
      {
        year: 2,
        modules: [
          { code: 'CLD201', name: 'Cloud Computing & Architecture (AWS Academy)', credits: 20, semester: 1 },
          { code: 'SWE201', name: 'Object-Oriented Software Engineering (Java)', credits: 20, semester: 1 },
          { code: 'SEC201', name: 'Cybersecurity Principles & Ethical Hacking', credits: 20, semester: 2 },
          { code: 'DAT201', name: 'Data Structures & Algorithms', credits: 20, semester: 2 },
        ]
      },
      {
        year: 3,
        modules: [
          { code: 'AI301', name: 'Applied Artificial Intelligence & Machine Learning', credits: 25, semester: 1 },
          { code: 'ENT301', name: 'Enterprise Systems & DevOps', credits: 25, semester: 1 },
          { code: 'CAP300', name: 'Industry Capstone Project & Internship', credits: 30, semester: 2 },
        ]
      }
    ],
    careerOutcomes: [
      'Cloud Solutions Architect',
      'Full-Stack Software Engineer',
      'Cybersecurity Specialist',
      'Database Administrator',
      'DevOps Engineer'
    ],
    certificationsIncluded: ['AWS Certified Cloud Practitioner', 'Cisco CCNA 1 & 2', 'Oracle Database SQL Certified'],
    tuitionFees: {
      upfrontAnnual: 42500,
      monthlyInstallment: 3850,
      deposit: 4500
    },
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bsc-cs',
    title: 'BSc in Computer Science',
    faculty: 'IT',
    facultyName: 'Faculty of Information Technology & Computer Science',
    qualificationLevel: 'Bachelor Degree',
    nqfLevel: 7,
    saqaId: '118202',
    durationYears: 3,
    studyModes: ['Full-Time (On-Campus)', 'Blended Learning'],
    badge: 'High Employment',
    featured: true,
    shortDescription: 'Deep dive into computational theory, artificial intelligence, algorithms, distributed systems, and quantum concepts.',
    fullDescription: 'Designed for high-achieving logical thinkers, the BSc in Computer Science focuses on fundamental computing theory, advanced algorithms, compiler design, AI models, and scalable systems architecture.',
    entryRequirements: {
      matricExemption: 'NSC Bachelor endorsement',
      minimumAps: 26,
      mathsRequirement: 'Mathematics Level 5 (60%+)',
      englishRequirement: 'English Level 4 (50%+)'
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'CSC101', name: 'Introduction to Theoretical Computer Science', credits: 15, semester: 1 },
          { code: 'MAT101', name: 'Discrete Mathematics & Linear Algebra', credits: 15, semester: 1 },
          { code: 'CSC102', name: 'Data Structures & Algorithmic Analysis', credits: 15, semester: 2 },
          { code: 'SYS102', name: 'Computer Architecture & Assembly', credits: 15, semester: 2 }
        ]
      },
      {
        year: 2,
        modules: [
          { code: 'CSC201', name: 'Operating System Internals & Linux Kernel', credits: 20, semester: 1 },
          { code: 'CSC202', name: 'Compiler Engineering & Automata Theory', credits: 20, semester: 2 }
        ]
      },
      {
        year: 3,
        modules: [
          { code: 'AI302', name: 'Deep Learning & Neural Networks', credits: 30, semester: 1 },
          { code: 'DIS301', name: 'Distributed Blockchain Systems', credits: 30, semester: 2 }
        ]
      }
    ],
    careerOutcomes: ['AI/ML Engineer', 'Systems Programmer', 'Algorithm Developer', 'Cyber Researcher', 'Data Scientist'],
    certificationsIncluded: ['IBM Machine Learning Specialist', 'CompTIA Security+'],
    tuitionFees: {
      upfrontAnnual: 44800,
      monthlyInstallment: 4050,
      deposit: 4500
    },
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bcom-bus-admin',
    title: 'BCom in Business Administration',
    faculty: 'Business',
    facultyName: 'Faculty of Business Management & Economics',
    qualificationLevel: 'Bachelor Degree',
    nqfLevel: 7,
    saqaId: '118203',
    durationYears: 3,
    studyModes: ['Full-Time (On-Campus)', 'Distance / Online', 'Blended Learning'],
    badge: 'Industry Preferred',
    featured: true,
    shortDescription: 'Build executive leadership, strategic management, corporate finance, digital marketing, and entrepreneurial skills.',
    fullDescription: 'The BCom in Business Administration prepares tomorrow’s corporate leaders and entrepreneurs. Combining core business disciplines with modern digital transformation modules.',
    entryRequirements: {
      matricExemption: 'NSC Bachelor endorsement',
      minimumAps: 22,
      mathsRequirement: 'Mathematics Level 3 (40%+) OR Mathematical Literacy Level 5 (60%+)',
      englishRequirement: 'English Level 4 (50%+)'
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'MAN101', name: 'Principles of Business Management', credits: 15, semester: 1 },
          { code: 'ACC101', name: 'Financial Accounting I', credits: 15, semester: 1 },
          { code: 'ECO101', name: 'Micro & Macro Economics', credits: 15, semester: 2 },
          { code: 'MKT101', name: 'Digital Marketing Fundamentals', credits: 15, semester: 2 }
        ]
      },
      {
        year: 2,
        modules: [
          { code: 'FIN201', name: 'Corporate Financial Management', credits: 20, semester: 1 },
          { code: 'HRM201', name: 'Human Resource Strategy & Labor Law', credits: 20, semester: 2 }
        ]
      },
      {
        year: 3,
        modules: [
          { code: 'STR301', name: 'Strategic Leadership & Change Management', credits: 25, semester: 1 },
          { code: 'ENT301', name: 'Venture Creation & Entrepreneurship Lab', credits: 25, semester: 2 }
        ]
      }
    ],
    careerOutcomes: ['Business Development Manager', 'Operations Analyst', 'Entrepreneur / Founder', 'Management Consultant'],
    certificationsIncluded: ['SAP ERP Essentials', 'Google Digital Marketing Certification'],
    tuitionFees: {
      upfrontAnnual: 39500,
      monthlyInstallment: 3550,
      deposit: 4000
    },
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'llb-law',
    title: 'Bachelor of Laws (LLB)',
    faculty: 'Law',
    facultyName: 'Faculty of Law',
    qualificationLevel: 'Bachelor Degree',
    nqfLevel: 8,
    saqaId: '118204',
    durationYears: 4,
    studyModes: ['Full-Time (On-Campus)', 'Blended Learning'],
    badge: 'Premier Faculty',
    featured: true,
    shortDescription: 'Comprehensive 4-year legal degree qualifying graduates for admission as advocates, attorneys, and legal advisors.',
    fullDescription: 'Richfield’s CHE-accredited LLB degree provides rigorous training in constitutional, criminal, commercial, cyber law, and international jurisprudence. Includes practical moot court trials.',
    entryRequirements: {
      matricExemption: 'NSC Bachelor endorsement',
      minimumAps: 28,
      mathsRequirement: 'Mathematics Level 3 OR Mathematical Literacy Level 5',
      englishRequirement: 'English Home Language Level 5 (60%+)'
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'LAW101', name: 'Foundations of South African Law & Jurisprudence', credits: 20, semester: 1 },
          { code: 'CON101', name: 'Constitutional Law & Human Rights', credits: 20, semester: 2 }
        ]
      },
      {
        year: 2,
        modules: [
          { code: 'CRM201', name: 'Criminal Law & Procedure', credits: 20, semester: 1 },
          { code: 'CNT201', name: 'Law of Contract & Specific Contracts', credits: 20, semester: 2 }
        ]
      },
      {
        year: 3,
        modules: [
          { code: 'CPN301', name: 'Company Law & Corporate Governance', credits: 25, semester: 1 },
          { code: 'CYB301', name: 'Cyberlaw, AI & Intellectual Property', credits: 25, semester: 2 }
        ]
      },
      {
        year: 4,
        modules: [
          { code: 'CIV401', name: 'Civil Procedure & Legal Practice', credits: 30, semester: 1 },
          { code: 'MOT400', name: 'Moot Court Litigation & Legal Clinic Internship', credits: 30, semester: 2 }
        ]
      }
    ],
    careerOutcomes: ['Attorney', 'Advocate', 'Corporate Legal Counsel', 'Compliance Director', 'Legal Tech Specialist'],
    certificationsIncluded: ['LexisNexis Legal Research Certification', 'Cyberlaw & POPIA Compliance Certificate'],
    tuitionFees: {
      upfrontAnnual: 46000,
      monthlyInstallment: 4150,
      deposit: 4500
    },
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hc-sysdev',
    title: 'Higher Certificate in Information Technology (Systems Development)',
    faculty: 'IT',
    facultyName: 'Faculty of Information Technology & Computer Science',
    qualificationLevel: 'Higher Certificate',
    nqfLevel: 5,
    saqaId: '118205',
    durationYears: 1,
    studyModes: ['Full-Time (On-Campus)', 'Distance / Online'],
    badge: 'Fast Track (1 Year)',
    featured: false,
    shortDescription: '1-year entry pathway into software development, web applications, and database administration with guaranteed degree articulation.',
    fullDescription: 'The Higher Certificate in IT provides hands-on practical skills in coding, web design, database administration, and IT support. Ideal bridging programme for students seeking fast entry into tech careers.',
    entryRequirements: {
      matricExemption: 'NSC with Higher Certificate endorsement',
      minimumAps: 18,
      mathsRequirement: 'Mathematics Level 3 OR Mathematical Literacy Level 4',
      englishRequirement: 'English Level 3 (40%+)'
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'HC101', name: 'End User Computing & Office Automation', credits: 15, semester: 1 },
          { code: 'HC102', name: 'HTML5, CSS3 & JavaScript Essentials', credits: 15, semester: 1 },
          { code: 'HC103', name: 'Database Fundamentals (MySQL)', credits: 15, semester: 2 },
          { code: 'HC104', name: 'Introduction to Python & Logic Design', credits: 15, semester: 2 }
        ]
      }
    ],
    careerOutcomes: ['Junior Web Developer', 'IT Support Technician', 'Database Assistant', 'Helpdesk Specialist'],
    certificationsIncluded: ['Microsoft Office Specialist (MOS)', 'CompTIA IT Fundamentals'],
    tuitionFees: {
      upfrontAnnual: 28500,
      monthlyInstallment: 2600,
      deposit: 3000
    },
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'dip-hrm',
    title: 'Diploma in Human Resource Management',
    faculty: 'HR',
    facultyName: 'Faculty of Public Management & Human Resources',
    qualificationLevel: 'Diploma',
    nqfLevel: 6,
    saqaId: '118206',
    durationYears: 3,
    studyModes: ['Full-Time (On-Campus)', 'Distance / Online'],
    badge: 'Versatile Career',
    featured: false,
    shortDescription: 'Master talent acquisition, organizational behavior, employee relations, CCMA arbitration, and payroll analytics.',
    fullDescription: 'Prepares graduates for leadership roles in people management, organizational development, and labor relations within corporate and state entities.',
    entryRequirements: {
      matricExemption: 'NSC Diploma endorsement',
      minimumAps: 20,
      mathsRequirement: 'Mathematical Literacy Level 4',
      englishRequirement: 'English Level 4'
    },
    yearlyModules: [
      {
        year: 1,
        modules: [
          { code: 'HR101', name: 'Introduction to Human Resources', credits: 15, semester: 1 },
          { code: 'OB101', name: 'Organizational Behavior & Psychology', credits: 15, semester: 2 }
        ]
      }
    ],
    careerOutcomes: ['HR Manager', 'Talent Acquisition Partner', 'Labor Relations Officer', 'Payroll Administrator'],
    certificationsIncluded: ['SABPP Associate Practitioner Pathway', 'VIP Payroll Certification'],
    tuitionFees: {
      upfrontAnnual: 34000,
      monthlyInstallment: 3100,
      deposit: 3500
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
  }
];

export const CAMPUSES_DATA: Campus[] = [
  {
    id: 'bryanston',
    name: 'Bryanston Innovation Campus (Main JHB)',
    city: 'Johannesburg',
    province: 'Gauteng',
    address: 'Richfield Campus, 2 Edge Road, Bryanston, Sandton, 2191',
    phone: '+27 (0)11 803 2000',
    email: 'bryanston@richfield.ac.za',
    facilities: ['Cisco CCNA Superlab', 'AWS Cloud Innovation Hub', 'Moot Courtroom', 'Hi-Tech Robotics & AI Center', 'Auditorium (500 seats)', 'Cafeteria & Study Lounges', 'High-Speed Fiber WiFi'],
    coordinates: { lat: -26.052, lng: 28.024 },
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
    virtualTourUrl: 'https://richfield.ac.za/virtual-tour/bryanston',
    isMainCampus: true
  },
  {
    id: 'umhlanga',
    name: 'Umhlanga Gateway Campus',
    city: 'Durban',
    province: 'KwaZulu-Natal',
    address: '15 Zenith Drive, Umhlanga Ridge, Durban, 4319',
    phone: '+27 (0)31 566 4000',
    email: 'umhlanga@richfield.ac.za',
    facilities: ['Tech Innovation Lab', 'Digital Library & Research Center', 'Distance Learning Studio', 'Student Lounge & Deck', 'Modern Lecture Theatres'],
    coordinates: { lat: -29.728, lng: 31.066 },
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80',
    virtualTourUrl: 'https://richfield.ac.za/virtual-tour/umhlanga'
  },
  {
    id: 'cape-town',
    name: 'Cape Town CBD Tech Hub',
    city: 'Cape Town',
    province: 'Western Cape',
    address: '45 Strand Street, Cape Town City Centre, 8000',
    phone: '+27 (0)21 422 3000',
    email: 'capetown@richfield.ac.za',
    facilities: ['Software Engineering Studio', 'Cybersecurity Sandbox', 'Rooftop Student Terrace', 'Cisco Networking Lab'],
    coordinates: { lat: -33.921, lng: 18.421 },
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    virtualTourUrl: 'https://richfield.ac.za/virtual-tour/capetown'
  },
  {
    id: 'pretoria',
    name: 'Pretoria Central Campus',
    city: 'Pretoria',
    province: 'Gauteng',
    address: 'Corner Paul Kruger & Pretorius Street, Pretoria CBD, 0002',
    phone: '+27 (0)12 320 5000',
    email: 'pretoria@richfield.ac.za',
    facilities: ['Law Library & Legal Clinic', 'Business Incubation Hub', 'E-Learning Computer Labs'],
    coordinates: { lat: -25.747, lng: 28.188 },
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80',
    virtualTourUrl: 'https://richfield.ac.za/virtual-tour/pretoria'
  },
  {
    id: 'polokwane',
    name: 'Polokwane Campus',
    city: 'Polokwane',
    province: 'Limpopo',
    address: '78 Landdros Mare Street, Polokwane, 0700',
    phone: '+27 (0)15 291 1000',
    email: 'polokwane@richfield.ac.za',
    facilities: ['Computer Superlabs', 'Career Placement Center', 'Study Pods'],
    coordinates: { lat: -23.904, lng: 29.458 },
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=800&q=80',
    virtualTourUrl: 'https://richfield.ac.za/virtual-tour/polokwane'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Thabo Mokoena',
    programme: 'BSc in Information Technology',
    graduationYear: 2023,
    currentRole: 'Senior Cloud Engineer',
    company: 'Amazon Web Services (AWS)',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'Studying at Richfield was the best decision of my life. The free AWS Cloud Practitioner certification built directly into my 2nd year curriculum helped me secure an AWS internship before I even graduated!'
  },
  {
    id: '2',
    name: 'Samantha Pillay',
    programme: 'Bachelor of Laws (LLB)',
    graduationYear: 2022,
    currentRole: 'Associate Legal Counsel',
    company: 'Deloitte Legal',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Deloitte.svg',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
    quote: 'The moot court trials and practical cyberlaw modules at Richfield set me apart from graduates from traditional universities. I entered corporate practice with real litigation confidence.'
  },
  {
    id: '3',
    name: 'Kagiso Dlamini',
    programme: 'BCom in Business Administration',
    graduationYear: 2021,
    currentRole: 'Founder & Managing Director',
    company: 'FinTech Innovations SA',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'Richfield’s Venture Creation incubator helped me build my business plan while still studying. Within 18 months of graduating, my fintech startup secured over R2.5 Million in seed funding.'
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Richfield Partners with Cisco & AWS to Launch Africa’s First AI-Powered Cloud Academy',
    category: 'News',
    date: 'August 02, 2026',
    readTime: '4 min read',
    summary: 'A multi-million rand investment brings next-generation quantum computing labs and generative AI workshops to all 8 Richfield campuses across South Africa.',
    content: 'Richfield Graduate Institute of Technology has officially partnered with global cloud giants AWS and Cisco to integrate generative AI and cloud infrastructure into all undergraduate curricula.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    author: 'Richfield Media Office'
  },
  {
    id: 'n2',
    title: 'Graduate Employability Benchmark: 88.4% of 2025 Class Employed Within 6 Months',
    category: 'Student Achievement',
    date: 'July 18, 2026',
    readTime: '3 min read',
    summary: 'Independent audit confirms Richfield graduates are among the most sought-after talent in banking, software engineering, and legal consultancy.',
    content: 'The latest national higher education tracer survey confirms that Richfield graduates enjoy an exceptional 88.4% employment rate.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    author: 'Career Development Centre'
  },
  {
    id: 'n3',
    title: 'Richfield Faculty of Law Wins National Inter-University Moot Court Championship',
    category: 'Student Achievement',
    date: 'June 29, 2026',
    readTime: '5 min read',
    summary: 'Fourth-year LLB students defeated top national law faculties in a simulated Constitutional Court hearing judged by senior advocates.',
    content: 'Richfield Law team showcased masterful legal reasoning in Constitutional Law and Data Privacy regulations.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    author: 'Faculty of Law'
  }
];

export const EVENTS_DATA: UniversityEvent[] = [
  {
    id: 'e1',
    title: 'Richfield National Open Day 2026 (On-Campus & Virtual)',
    date: '22 August 2026',
    time: '09:00 - 15:00 SAST',
    location: 'All 8 Campuses + Livestream',
    type: 'Open Day',
    description: 'Explore state-of-the-art labs, meet faculty deans, calculate your APS score live, and get instant provisional admission on the day!',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    rsvpOpen: true
  },
  {
    id: 'e2',
    title: 'Annual Tech & Cybersecurity Career Expo',
    date: '10 September 2026',
    time: '10:00 - 16:00 SAST',
    location: 'Bryanston Main Campus Auditorium',
    type: 'Career Fair',
    description: 'Over 45 hiring employers including Vodacom, Standard Bank, AWS, Deriv, Deloitte, and Microsoft recruiting final-year students.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    rsvpOpen: true
  },
  {
    id: 'e3',
    title: '2026 Spring Graduation Ceremony',
    date: '15 October 2026',
    time: '11:00 SAST',
    location: 'Durban ICC & Sandton Convention Centre',
    type: 'Graduation',
    description: 'Celebrating the achievements of over 3,500 graduating scholars receiving Degrees, Diplomas, and Postgrad Honours.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    rsvpOpen: true
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'fq1',
    question: 'Is Richfield fully accredited by official higher education bodies in South Africa?',
    answer: 'Yes! Richfield Graduate Institute of Technology is registered with the Department of Higher Education and Training (DHET) as a Private Higher Education Institution under the Higher Education Act, 1997. Registration Certificate No. 2000/HE07/008. All programmes are accredited by the Council on Higher Education (CHE) and registered on the National Qualifications Framework (NQF) by the South African Qualifications Authority (SAQA).',
    category: 'Admissions'
  },
  {
    id: 'fq2',
    question: 'What are the free industry certifications included in my degree?',
    answer: 'Depending on your chosen faculty, Richfield integrates official international vendor certifications directly into your tuition at no extra charge! This includes AWS Academy Cloud Practitioner, Cisco CCNA Networking, Microsoft Certified Fundamentals, Oracle Database SQL, and LexisNexis Legal Research.',
    category: 'Admissions'
  },
  {
    id: 'fq3',
    question: 'How do the flexible monthly payment plans work?',
    answer: 'Richfield believes quality higher education must be accessible. Students can pay tuition via a small initial deposit followed by 10 interest-free monthly installments. We also offer early-bird payment discounts of up to 10% for full upfront settlement and merit bursaries for high-achieving Matriculants.',
    category: 'Fees & Bursaries'
  },
  {
    id: 'fq4',
    question: 'Can I study 100% online if I live far from a physical campus?',
    answer: 'Absolutely! Richfield Online Learning (Distance Learning) provides interactive video lectures, virtual laboratory sandboxes, e-textbooks, dedicated academic tutors, and 24/7 online assignment submission through our modern LMS.',
    category: 'Online Learning'
  },
  {
    id: 'fq5',
    question: 'What is the APS (Admission Point Score) required for degree programmes?',
    answer: 'Degree programmes typically require an APS score of 24+ with a Bachelor endorsement. Diplomas require APS 20+, and Higher Certificates require APS 16+. If your APS is slightly lower, our 1-year Higher Certificate serves as a seamless stepping stone into Year 2 of the Bachelor Degree!',
    category: 'Admissions'
  }
];

export const MOCK_STUDENT_PORTAL: StudentPortalMock = {
  studentId: 'ST2025-9821',
  name: 'Kagiso Vance',
  programme: 'BSc in Information Technology (Year 2)',
  yearOfStudy: 2,
  gpa: 3.82,
  currentSemester: 'Semester 2 - 2026',
  financialBalance: 0.00,
  assignmentsDue: [
    { id: 'a1', courseCode: 'CLD201', title: 'AWS Cloud Architecture Case Study', dueDate: '14 Aug 2026', status: 'Pending' },
    { id: 'a2', courseCode: 'SWE201', title: 'Java Spring Boot REST API Project', dueDate: '18 Aug 2026', status: 'Submitted' },
    { id: 'a3', courseCode: 'SEC201', title: 'Network Penetration Testing Lab Report', dueDate: '25 Aug 2026', status: 'Pending' }
  ],
  recentGrades: [
    { courseCode: 'NET101', courseName: 'Cisco CCNA Fundamentals', grade: 'A+', percentage: 92 },
    { courseCode: 'ITP101', courseName: 'Advanced C# & Object Design', grade: 'A', percentage: 88 },
    { courseCode: 'DBS101', courseName: 'Relational Database Systems', grade: 'A-', percentage: 85 }
  ],
  todaySchedule: [
    { time: '09:00 - 10:30', subject: 'Cloud Architecture (CLD201)', room: 'Cisco Superlab 3B', lecturer: 'Dr. M. Naidoo' },
    { time: '11:00 - 12:30', subject: 'Software Engineering (SWE201)', room: 'Tech Auditorium 1', lecturer: 'Prof. A. Botha' },
    { time: '14:00 - 16:00', subject: 'Cybersecurity Practical Sandbox', room: 'Cyber Lab 2', lecturer: 'Ing. S. Khumalo' }
  ]
};
