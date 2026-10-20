// ============================================================================
// PROFILE DATA — Central data source for all portfolio content
// All information is sourced directly from CV. No fabricated data.
// ============================================================================

export const profile = {
  name: "Sashika Chandrasekara",
  firstName: "Sashika",
  lastName: "Chandrasekara",
  title: "IT Infrastructure & Systems Professional",
  subtitle:
    "Systems Administration | Network Infrastructure | Enterprise IT Support | Microsoft 365 | Virtualization | Software Engineering",
  summary:
    "Results-driven IT Professional with over 8 years of hands-on experience in IT Support, Systems Administration, Network Infrastructure, and Enterprise IT Operations. Experienced in managing enterprise environments, Active Directory, Microsoft 365, VMware, Hyper-V, ERP systems, and campus-wide fiber network infrastructure.",
  education:
    "Holds a BSc (Hons) in Computer Science (Software Engineering) from the University of Wolverhampton with Second Class Upper Division, complemented by a Pearson BTEC Level 5 HND in Computing (Software Engineering).",
  location: "Kurunegala, Sri Lanka",
  email: "sashika.sameera@gmail.com",
  phone: "+94779533458",
  linkedin: "https://www.linkedin.com/in/sashika-sameera",
  linkedinDisplay: "linkedin.com/in/sashika-sameera",
  github: "https://github.com/sashika119",
  githubDisplay: "github.com/sashika119",
  liveUrl: "https://sashika-sameera.vercel.app",
  cvPath: "/Sashika-Chandrasekara-CV.pdf",
  photoUrl: "/profile.jpg",
  availability: "Open to Opportunities",
  heroHeadline:
    "Building Reliable IT Infrastructure. Securing Systems. Enabling Business Continuity.",
  heroStatement:
    "IT Infrastructure & Systems Professional with 8+ years of experience in enterprise IT support, networking, systems administration, virtualization, and IT operations.",
} as const;

export const metrics = [
  { value: "8+", label: "Years IT Experience" },
  { value: "250+", label: "Users Supported" },
  { value: "CCNA", label: "Certified" },
  { value: "2:1", label: "BSc (Hons)" },
  { value: "Enterprise", label: "IT Operations" },
] as const;

export const strengths = [
  "Enterprise IT Infrastructure Management",
  "Network Design & Implementation",
  "Systems Administration & Server Management",
  "Virtualization (VMware ESXi, Hyper-V)",
  "Active Directory & Microsoft 365",
  "Hardware & Software Troubleshooting",
  "IT Asset Management & Documentation",
  "Software Engineering & Development",
] as const;

export interface ExpertiseCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const expertise: ExpertiseCategory[] = [
  {
    title: "IT Infrastructure",
    icon: "Server",
    skills: [
      "Enterprise IT Support",
      "Systems Administration",
      "Hardware & Software Troubleshooting",
      "IT Asset Management",
      "Technical Documentation",
    ],
  },
  {
    title: "Networking",
    icon: "Network",
    skills: [
      "Fiber Optics",
      "Cisco Routing & Switching",
      "VLAN",
      "TCP/IP",
      "DHCP",
      "Aruba/HPE Switching",
    ],
  },
  {
    title: "Systems Administration",
    icon: "Monitor",
    skills: [
      "Windows Server",
      "Active Directory",
      "Group Policy",
      "Microsoft 365",
      "VMware ESXi",
      "Hyper-V",
      "Linux",
    ],
  },
  {
    title: "Cloud & Security",
    icon: "Shield",
    skills: [
      "Microsoft 365",
      "Exchange Online",
      "MFA",
      "Firebase",
      "CrowdStrike",
      "Bitdefender GravityZone",
    ],
  },
  {
    title: "Software Engineering",
    icon: "Code",
    skills: [
      "Python",
      "Flutter",
      "Java",
      "C#",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "SQL",
    ],
  },
  {
    title: "Data & Design",
    icon: "BarChart",
    skills: [
      "Microsoft SQL Server",
      "MySQL",
      "Power BI",
      "Figma",
      "UI/UX",
    ],
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  highlights: string[];
  infrastructureHighlights?: string[];
}

export const experience: Experience[] = [
  {
    company: "National Institute of Business Management (NIBM)",
    role: "System Support Assistant",
    period: "Nov 2023 – Present",
    startDate: "2023-11",
    endDate: "Present",
    current: true,
    highlights: [
      "1st and 2nd level IT support for 250+ staff members",
      "Management of multiple computer laboratories",
      "Campus-wide Fiber Network Project with secondary backup fiber connection and failover strategy",
      "Active Directory administration on Windows Server 2019",
      "Group Policy management and enforcement",
      "Microsoft 365 administration including MFA, account management, backup and restoration",
      "VMware ESXi and Hyper-V virtualization management",
      "Windows Server migration",
      "ERP support and maintenance",
      "IT asset management and software licensing",
      "Incident reporting and technical documentation",
      "Hardware deployment and vendor coordination",
      "VoIP infrastructure support",
    ],
    infrastructureHighlights: [
      "Active Directory",
      "Microsoft 365",
      "Virtualization",
      "Network Infrastructure",
      "ERP",
      "User Support",
    ],
  },
  {
    company: "Global System Solutions International",
    role: "QA Systems Technician",
    period: "Jan 2019 – Aug 2023",
    startDate: "2019-01",
    endDate: "2023-08",
    highlights: [
      "Quality assurance testing and systems validation",
      "Hardware and software troubleshooting",
      "Technical support and documentation",
    ],
  },
  {
    company: "Charlton Business Centre — Kandy",
    role: "Senior Computer Technician",
    period: "Nov 2013 – Dec 2016",
    startDate: "2013-11",
    endDate: "2016-12",
    highlights: [
      "Senior-level hardware and software troubleshooting",
      "System assembly, configuration, and deployment",
      "Customer technical support",
    ],
  },
  {
    company: "E Line Technologies",
    role: "Trainee Computer Hardware Technician",
    period: "Jul 2013 – Nov 2013",
    startDate: "2013-07",
    endDate: "2013-11",
    highlights: [
      "Hardware diagnostics and repair",
      "System assembly and configuration",
      "Technical support fundamentals",
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features?: string[];
  problem?: string;
  solution?: string;
  architecture?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "campus-network",
    title: "Campus-Wide Fiber Network Infrastructure",
    subtitle: "NIBM Kurunegala — Network Design & Implementation",
    description:
      "Designed and configured a campus-wide fiber optic network infrastructure with primary and secondary backup fiber connections and an automated failover strategy to ensure business continuity for 250+ users.",
    technologies: [
      "Cisco Networking",
      "Fiber Optics",
      "VLAN",
      "TCP/IP",
      "DHCP",
      "Aruba/HPE Switching",
    ],
    features: [
      "Primary and secondary fiber optic connections",
      "Automated failover and redundancy strategy",
      "VLAN segmentation for network security",
      "Campus-wide connectivity for 250+ users",
      "Multiple computer laboratory networking",
      "Integration with Active Directory and campus services",
      "VoIP infrastructure support",
      "Network monitoring and documentation",
    ],
    problem:
      "The campus required a reliable, high-performance network infrastructure to support over 250 staff members, multiple computer laboratories, and critical enterprise services including Active Directory, ERP systems, and VoIP — with minimal downtime.",
    solution:
      "Designed and implemented a campus-wide fiber optic network with primary and secondary fiber connections, automated failover, VLAN segmentation for security and traffic management, and integration with existing campus infrastructure services.",
    architecture:
      "Internet → Primary Fiber + Secondary Fiber (Failover) → Core Network (Routing & Switching) → VLAN Segmentation → Campus Services (AD, ERP, Virtualization) + Computer Labs + End Users (250+)",
  },
  {
    id: "nutriguard",
    title: "NutriGuard",
    subtitle: "AI-Powered Nutrition Detector & Meal Planner",
    description:
      "Developed a Flutter mobile application for nutrition tracking with Firebase authentication and Firestore, Python-based calculation logic and Flask API integration for chatbot model risk alerts.",
    technologies: [
      "Flutter",
      "Firebase Authentication",
      "Firestore",
      "Python",
      "Flask APIs",
    ],
    features: [
      "Nutrition tracking and analysis",
      "Firebase Authentication integration",
      "Firestore database for real-time data",
      "Python-based calculation logic",
      "Flask API integration",
      "Chatbot model for risk alerts",
      "Meal planning capabilities",
    ],
    problem:
      "Users need an accessible way to track nutrition, detect dietary risks, and plan balanced meals with AI-powered assistance.",
    solution:
      "Built a cross-platform mobile application combining Flutter for the frontend, Firebase for authentication and data storage, and Python Flask APIs for intelligent nutrition analysis and chatbot-based risk alerts.",
    architecture:
      "Flutter (Frontend) → Firebase Auth & Firestore (Backend) → Python Flask APIs (AI/ML Processing) → Chatbot Risk Alert System",
  },
  {
    id: "payroll-management",
    title: "Employee Payroll Management System",
    subtitle: "Griffindo Toys",
    description:
      "Designed a GUI-based payroll management system using C#, Visual Studio and Microsoft SQL Server.",
    technologies: ["C#", "Visual Studio", "Microsoft SQL Server"],
    features: [
      "Employee data management",
      "Payroll calculation and processing",
      "GUI-based interface",
      "Database-driven architecture",
    ],
  },
  {
    id: "film-production-db",
    title: "Film Production Database System",
    subtitle: "Quiet Attic Films",
    description:
      "Implemented a relational database solution using C# and Microsoft SQL Server.",
    technologies: ["C#", "Microsoft SQL Server"],
    features: [
      "Relational database design",
      "Data management interface",
      "Query optimization",
    ],
  },
  {
    id: "evc-streams",
    title: "EVC Streams",
    subtitle: "UI/UX Design Project",
    description:
      "Designed user-centered wireframes and interactive prototypes using Figma.",
    technologies: ["Figma"],
    features: [
      "User-centered wireframes",
      "Interactive prototypes",
      "UI/UX design principles",
      "Design system creation",
    ],
  },
];

export interface Education {
  degree: string;
  field: string;
  institution: string;
  campus?: string;
  grade?: string;
  period: string;
}

export const education: Education[] = [
  {
    degree: "BSc (Hons) Computer Science",
    field: "Software Engineering",
    institution: "University of Wolverhampton",
    campus: "CINEC Campus, Malabe",
    grade: "Second Class Upper Division (2:1)",
    period: "Sep 2025 – Oct 2026",
  },
  {
    degree: "Pearson BTEC Level 5 Higher National Diploma",
    field: "HND in Computing — Software Engineering",
    institution: "ESOFT Metro Campus",
    campus: "Kurunegala",
    period: "2023 – 2025",
  },
];

export interface Certification {
  title: string;
  issuer?: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    icon: "Award",
  },
  {
    title: "Computer Hardware Course — NVQ 3",
    icon: "GraduationCap",
  },
  {
    title: "Computer Hardware Course — NVQ 4",
    icon: "GraduationCap",
  },
  {
    title: "Certificate Course in Computer Science",
    issuer: "NIBM",
    icon: "BookOpen",
  },
];

export const skillGroups = [
  {
    category: "Networking",
    skills: [
      "Cisco Routing & Switching",
      "Fiber Optics",
      "VLAN",
      "TCP/IP",
      "DHCP",
      "DNS",
      "Aruba/HPE Switching",
      "VoIP",
      "Failover & Redundancy",
    ],
  },
  {
    category: "Systems",
    skills: [
      "Windows Server 2019",
      "Active Directory",
      "Group Policy",
      "Hyper-V",
      "VMware ESXi",
      "Linux",
      "Server Migration",
    ],
  },
  {
    category: "Cloud & Security",
    skills: [
      "Microsoft 365",
      "Exchange Online",
      "MFA",
      "Firebase",
      "CrowdStrike",
      "Bitdefender GravityZone",
    ],
  },
  {
    category: "Software",
    skills: [
      "Python",
      "Flutter",
      "Dart",
      "Java",
      "C#",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "SQL",
      "Flask",
    ],
  },
  {
    category: "Database",
    skills: ["Microsoft SQL Server", "MySQL", "Firestore"],
  },
  {
    category: "Monitoring & Tools",
    skills: [
      "Power BI",
      "ERP Systems",
      "IT Asset Management",
      "Incident Reporting",
      "Technical Documentation",
    ],
  },
  {
    category: "Design",
    skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
  },
];

export const careerValue = [
  {
    title: "Enterprise Support",
    description:
      "Reliable end-user and infrastructure support across enterprise environments.",
    icon: "Headphones",
  },
  {
    title: "Infrastructure Thinking",
    description:
      "Experience across networking, servers, virtualization and IT operations.",
    icon: "Server",
  },
  {
    title: "Troubleshooting",
    description:
      "Structured diagnosis and resolution of hardware, software and connectivity issues.",
    icon: "Wrench",
  },
  {
    title: "Business Continuity",
    description:
      "Experience with backup connectivity and infrastructure reliability.",
    icon: "ShieldCheck",
  },
  {
    title: "Cross-Functional Collaboration",
    description: "Experience working with vendors and internal teams.",
    icon: "Users",
  },
  {
    title: "Technical Growth",
    description:
      "Combination of enterprise IT experience and software engineering education.",
    icon: "TrendingUp",
  },
];

export const whyHireMe = [
  "8+ years of practical IT experience",
  "Enterprise IT support experience",
  "Networking and infrastructure knowledge",
  "Systems administration experience",
  "CCNA certification",
  "Strong troubleshooting capability",
  "BSc (Hons) Computer Science — 2:1",
  "HND in Software Engineering",
  "Software development knowledge",
  "Experience supporting 250+ users",
];

export const workflow = [
  { step: "01", title: "Incident / Requirement" },
  { step: "02", title: "Initial Diagnosis" },
  { step: "03", title: "Root Cause Analysis" },
  { step: "04", title: "Solution Planning" },
  { step: "05", title: "Implementation" },
  { step: "06", title: "Testing" },
  { step: "07", title: "Documentation" },
  { step: "08", title: "Monitoring & Follow-up" },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;
