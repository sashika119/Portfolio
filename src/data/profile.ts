// ============================================================================
// PROFILE DATA — Central verified data source for all portfolio content
// All information is confirmed and aligned with verified professional records.
// ============================================================================

export const profile = {
  name: "Sashika Chandrasekara",
  alternateName: "Sashika Sameera",
  firstName: "Sashika",
  lastName: "Chandrasekara",
  title: "IT Infrastructure & Systems Professional",
  professionalIdentity:
    "IT Support, Systems Administration, Network Infrastructure and Software Engineering Professional",
  subtitle:
    "IT Support | Systems Administration | Network Infrastructure | Virtualization | Microsoft 365 | Software Engineering",
  summary:
    "Sashika Chandrasekara (also known professionally as Sashika Sameera) is an IT Support, Systems Administration, Network Infrastructure, and Software Engineering Professional based in Kurunegala, Sri Lanka, with over 8 years of IT-related experience. Currently serving as a System Support Assistant at the National Institute of Business Management (NIBM), he supports 250+ users across Active Directory, Microsoft 365, VMware ESXi, Hyper-V, ERP systems, and campus-wide fiber network infrastructure.",
  education:
    "Holds a BSc (Hons) in Computer Science (Software Engineering) from the University of Wolverhampton (CINEC Campus, Malabe) with Second Class Upper Division (2:1), complemented by a Pearson BTEC Level 5 HND in Computing (Software Engineering) and Cisco Certified Network Associate (CCNA) certification.",
  location: "Kurunegala, Sri Lanka",
  city: "Kurunegala",
  country: "Sri Lanka",
  countryCode: "LK",
  email: "sashika.sameera@gmail.com",
  phone: "+94779533458",
  linkedin: "https://www.linkedin.com/in/sashika-sameera",
  linkedinDisplay: "linkedin.com/in/sashika-sameera",
  github: "https://github.com/sashika119",
  githubDisplay: "github.com/sashika119",
  liveUrl: "https://sashika-sameera.vercel.app",
  canonicalUrl: "https://sashika-sameera.vercel.app/",
  cvPath: "/Sashika-Chandrasekara-CV.pdf",
  photoUrl: "/profile.jpg",
  photoAlt:
    "Sashika Chandrasekara (Sashika Sameera) — IT Support, Systems Administration, Network Infrastructure and Software Engineering Professional",
  availability: "Open to Opportunities",
  heroHeadline:
    "Building Reliable IT Infrastructure. Securing Systems. Enabling Business Continuity.",
  heroStatement:
    "Sashika Chandrasekara (Sashika Sameera) is an IT Support, Systems Administration, Network Infrastructure, and Software Engineering Professional with 8+ years of hands-on experience in enterprise IT operations, Microsoft 365, Active Directory, virtualization, and campus-wide fiber networking.",
} as const;

export const metrics = [
  { value: "8+", label: "Years IT Experience" },
  { value: "250+", label: "Users Supported" },
  { value: "CCNA", label: "Certified" },
  { value: "2:1", label: "BSc (Hons)" },
  { value: "Enterprise", label: "IT Operations" },
] as const;

export const strengths = [
  "Enterprise IT Support & Helpdesk Operations",
  "Network Infrastructure & Fiber Connectivity",
  "Systems Administration (Windows Server, AD, GPO)",
  "Virtualization (VMware ESXi, Hyper-V)",
  "Microsoft 365 & Identity Access Management",
  "Hardware & Network Troubleshooting",
  "IT Asset Management & Technical Documentation",
  "Software Engineering & Automation",
] as const;

// ----------------------------------------------------------------------------
// TECHNICAL CAPABILITIES — 8 Clear Professional Categories (Item 6)
// ----------------------------------------------------------------------------
export interface SkillCategory {
  category: string;
  icon: string;
  description: string;
  skills: string[];
}

export const technicalCategories: SkillCategory[] = [
  {
    category: "Enterprise IT Support",
    icon: "Headphones",
    description: "Helpdesk operations, user support, incident resolution, and asset lifecycle management.",
    skills: [
      "1st & 2nd Level IT Support",
      "Incident & Request Management",
      "Hardware Diagnostics & Repair",
      "Software Deployment & Troubleshooting",
      "Remote Desktop Support",
      "IT Asset Management",
      "Technical Documentation & SOPs",
      "Vendor Coordination",
    ],
  },
  {
    category: "Networking and Infrastructure",
    icon: "Network",
    description: "Enterprise routing, switching, fiber cabling, VLAN segmentation, and perimeter security.",
    skills: [
      "TCP/IP & Subnetting",
      "Cisco Routing & Switching",
      "Aruba/HPE Switching",
      "VLAN Segmentation",
      "Fiber Optic Cabling & Termination",
      "Wireless Network (WLAN)",
      "DHCP & DNS Architecture",
      "Firewalls & VPNs",
    ],
  },
  {
    category: "Systems Administration",
    icon: "Server",
    description: "Directory services, policy enforcement, server roles, and enterprise email environments.",
    skills: [
      "Windows Server (2016 / 2019 / 2022)",
      "Active Directory Domain Services (AD DS)",
      "Group Policy Management (GPO)",
      "Microsoft 365 Administration",
      "Exchange Online Management",
      "Server Migration & Upgrades",
      "User & Access Provisioning",
      "Linux Basics & Administration",
    ],
  },
  {
    category: "Virtualization and Backup",
    icon: "Cpu",
    description: "Hypervisor deployment, VM lifecycle, data resilience, and continuity planning.",
    skills: [
      "VMware ESXi & vSphere",
      "Microsoft Hyper-V",
      "Virtual Machine Provisioning",
      "Virtual Network Configuration",
      "System Backup Operations",
      "Disaster Recovery Planning",
      "Storage Allocation & Snapshots",
    ],
  },
  {
    category: "Cloud and Security",
    icon: "Shield",
    description: "Identity governance, multi-factor authentication, endpoint protection, and security policies.",
    skills: [
      "Microsoft 365 Cloud Services",
      "Multi-Factor Authentication (MFA)",
      "Identity & Access Management (IAM)",
      "Bitdefender GravityZone Endpoint Security",
      "CrowdStrike Falcon Fundamentals",
      "Security Patch Management",
      "Password & Access Policy Enforcement",
    ],
  },
  {
    category: "Monitoring and Troubleshooting",
    icon: "Activity",
    description: "Packet inspection, continuous uptime tracking, diagnostic tools, and root cause analysis.",
    skills: [
      "Wireshark Packet Analysis",
      "Ping, Traceroute & Netstat Utilities",
      "PRTG Network Monitor Fundamentals",
      "Windows Event Viewer Analysis",
      "Network Throughput & Latency Testing",
      "Hardware Diagnostics Utilities",
      "Root Cause Analysis (RCA)",
    ],
  },
  {
    category: "Software Development",
    icon: "Code",
    description: "Full-stack application development, scripting, and mobile software engineering.",
    skills: [
      "Python",
      "SQL",
      "Java",
      "JavaScript",
      "React / Next.js",
      "Node.js",
      "Flutter & Dart",
      "Firebase Integration",
      "C# (.NET)",
    ],
  },
  {
    category: "Databases and UI/UX",
    icon: "Database",
    description: "Relational database administration, schema modeling, and interactive prototyping.",
    skills: [
      "Microsoft SQL Server",
      "MySQL",
      "Cloud Firestore",
      "Relational Schema Design",
      "SQL Query Optimization",
      "Figma Wireframing & Prototyping",
      "UI/UX Design Principles",
    ],
  },
];

// Backwards compatibility alias
export const expertise = technicalCategories.slice(0, 6).map((c) => ({
  title: c.category,
  icon: c.icon,
  skills: c.skills.slice(0, 6),
}));

export const skillGroups = technicalCategories.map((c) => ({
  category: c.category,
  skills: c.skills,
}));

// ----------------------------------------------------------------------------
// EMPLOYMENT HISTORY — Verified Career Timeline
// ----------------------------------------------------------------------------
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
      "1st and 2nd level IT support for 250+ staff members and hundreds of students across multiple campus facilities.",
      "Comprehensive management of multiple computer laboratories with automated software deployments and maintenance.",
      "Campus-wide Fiber Network Infrastructure: configured primary and secondary backup fiber links with routing failover.",
      "Active Directory Domain Services administration on Windows Server 2019, including user lifecycle and security auditing.",
      "Group Policy Object (GPO) configuration and enforcement for baseline security and computer lab standardization.",
      "Microsoft 365 administration covering Exchange Online, MFA policy rollouts, account provisioning, and mailbox backups.",
      "Virtualization management across VMware ESXi and Microsoft Hyper-V platforms supporting internal enterprise services.",
      "Windows Server migrations, server role provisioning, and critical patch updates.",
      "ERP system support, daily database backup monitoring, and user authorization administration.",
      "IT asset inventory tracking, hardware lifecycle deployment, software license compliance, and vendor coordination.",
      "VoIP infrastructure maintenance, extension provisioning, and network connectivity support.",
      "Structured incident logging, resolution tracking, and standard operating procedure (SOP) documentation.",
    ],
    infrastructureHighlights: [
      "Active Directory & GPO",
      "Microsoft 365 & MFA",
      "VMware & Hyper-V",
      "Fiber Network Infrastructure",
      "ERP Support",
      "250+ Users Supported",
    ],
  },
  {
    company: "Global System Solutions International",
    role: "QA Systems Technician",
    period: "Jan 2019 – Aug 2023",
    startDate: "2019-01",
    endDate: "2023-08",
    highlights: [
      "Quality assurance testing and technical validation of enterprise systems, software modules, and client hardware.",
      "Hardware and software diagnostics, cross-platform issue recreation, and structured bug tracking.",
      "Technical support documentation, release verification, and coordination with technical leads.",
      "Verification of system configurations, network connectivity, and operating system deployment integrity.",
    ],
  },
  {
    company: "Charlton Business Centre — Kandy",
    role: "Senior Computer Technician",
    period: "Nov 2013 – Dec 2016",
    startDate: "2013-11",
    endDate: "2016-12",
    highlights: [
      "Senior-level diagnostic troubleshooting for desktop computers, servers, and business networking hardware.",
      "Custom system assembly, operating system configuration, driver optimization, and peripheral installation.",
      "Direct technical support for corporate and retail clients, resolving complex hardware failures and data recovery needs.",
    ],
  },
  {
    company: "E Line Technologies",
    role: "Trainee Computer Hardware Technician",
    period: "Jul 2013 – Nov 2013",
    startDate: "2013-07",
    endDate: "2013-11",
    highlights: [
      "Foundational hardware diagnostics, component-level testing, and workstation maintenance.",
      "Motherboard, storage, and memory diagnostics, power supply testing, and operating system setup.",
      "Adherence to workplace safety, ESD prevention protocols, and service documentation.",
    ],
  },
];

// ----------------------------------------------------------------------------
// PROJECTS & CASE STUDIES — Verified Evidence & Architectural Details
// ----------------------------------------------------------------------------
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
  roleAndResponsibilities?: string[];
  implementationDetails?: string[];
  challengesAndTroubleshooting?: string[];
  lessonsLearned?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "campus-network",
    title: "Campus-Wide Fiber Network Infrastructure",
    subtitle: "NIBM Kurunegala — Network Architecture & Implementation",
    description:
      "Designed and configured a campus-wide fiber optic network infrastructure with primary and secondary backup fiber connectivity and failover strategy to ensure business continuity for 250+ users across administrative units and computer laboratories.",
    technologies: [
      "Cisco Networking",
      "Fiber Optics (Single/Multi-Mode)",
      "VLAN Segmentation",
      "TCP/IP & Subnetting",
      "DHCP & DNS Architecture",
      "Aruba/HPE Switching",
      "Failover Strategy",
    ],
    features: [
      "Primary and secondary fiber optic connectivity for campus backbone",
      "Network redundancy design with automated route failover strategy",
      "VLAN segmentation separating staff, student computer labs, and administration",
      "Campus-wide high-throughput connectivity supporting 250+ active endpoints",
      "Multiple computer laboratory local area network provisioning and cable management",
      "Integration with Active Directory Domain Services, campus ERP, and VoIP services",
      "Standardized patch panels, rack organization, and cable color coding",
      "Network documentation, port mapping, and disaster recovery procedures",
    ],
    problem:
      "The NIBM Kurunegala campus required a resilient, high-capacity network infrastructure to support 250+ staff members, multiple multi-seat student computer laboratories, and mission-critical enterprise services including Active Directory, campus ERP, and VoIP. Previously, single-path uplinks risked halting operations during physical cable faults or ISP link disruptions.",
    solution:
      "Implemented a structured campus fiber optic backbone with primary and secondary fiber connectivity. Configured core and distribution switching with automated failover routing, segmented broadcast domains into isolated VLANs for security and traffic prioritization, and established organized rack management to guarantee operational continuity.",
    architecture:
      "ISP Gateway (Primary Fiber) + Secondary Backup Link (Failover Strategy) → Core Distribution Switch → VLAN Segmentation (Admin VLAN 10, Staff VLAN 20, Student Labs VLAN 30, VoIP VLAN 40) → Edge Switches → 250+ Campus Endpoints & Virtualized Enterprise Servers (AD, ERP)",
    roleAndResponsibilities: [
      "Participated in physical fiber routing planning and switch placement across campus buildings.",
      "Configured Cisco and Aruba managed switches, port profiles, and 802.1Q trunk links.",
      "Implemented VLAN segmentation across staff offices, administrative units, and computer labs.",
      "Set up DHCP scopes, IP reservation tables, and DNS forwarders for campus workstations.",
      "Conducted physical termination checks, patch panel labeling, and rack cable hygiene.",
      "Performed simulated link failover drills to verify automated path switching between fiber lines.",
    ],
    challengesAndTroubleshooting: [
      "Inter-switch Trunking & Transceiver Matching: Resolved SFP transceiver compatibility issues between different switch hardware generations by standardizing optical modules.",
      "IP Conflict Prevention in Large Labs: Implemented strict DHCP reservations and isolated lab VLANs to prevent accidental static IP collisions introduced by student exercises.",
      "Physical Path Vulnerability: Ensured the primary and secondary fiber runs took geographically diverse conduits across the campus grounds to avoid simultaneous physical damage.",
    ],
    lessonsLearned: [
      "Network documentation and clear physical port tagging save hours during emergency troubleshooting.",
      "VLAN segmentation is essential not only for security but also for confining broadcast storms to single laboratories.",
      "Regular scheduled testing of the secondary backup failover link is vital to ensure it will perform seamlessly when needed.",
    ],
  },
  {
    id: "nutriguard",
    title: "NutriGuard",
    subtitle: "Mobile Nutrition Analysis Application",
    description:
      "Developed a Flutter cross-platform mobile application for nutrition tracking with Firebase Authentication, Cloud Firestore real-time storage, and Python Flask REST APIs for intelligent nutritional risk calculation.",
    technologies: [
      "Flutter & Dart",
      "Firebase Authentication",
      "Cloud Firestore",
      "Python",
      "Flask REST APIs",
    ],
    features: [
      "User authentication and personal profile management via Firebase Auth",
      "Real-time dietary data logging stored in Cloud Firestore",
      "Python-powered nutritional risk evaluation algorithms via Flask API",
      "Interactive meal planning and intake history visualization",
      "Responsive cross-platform user interface designed with mobile usability in mind",
    ],
    problem:
      "Users often struggle to maintain structured nutrition logs and understand dietary risk factors without complex, paid health software.",
    solution:
      "Engineered an intuitive mobile application linking a clean Flutter client to a Python Flask API backend for automated nutritional assessments and risk warnings.",
    architecture:
      "Flutter Mobile UI → Firebase Auth & Cloud Firestore (Client State & User Data) → Python Flask API (Dietary Calculation & Alert Engine)",
  },
  {
    id: "payroll-management",
    title: "Employee Payroll Management System",
    subtitle: "Enterprise Desktop Application — Griffindo Toys Case Study",
    description:
      "Engineered a desktop-based employee payroll management application utilizing C#, .NET Framework, Windows Forms, and Microsoft SQL Server for secure salary calculations and record keeping.",
    technologies: ["C#", ".NET Framework", "Microsoft SQL Server", "Windows Forms"],
    features: [
      "Employee records management (creation, updates, departmental sorting)",
      "Automated salary, allowance, overtime, and deduction calculation engine",
      "Role-based access authentication and user privilege management",
      "Normalized Microsoft SQL Server database with parameterized queries",
    ],
    problem:
      "Manual payroll calculations were time-consuming, prone to human calculation errors, and lacked automated audit trails.",
    solution:
      "Developed a structured desktop application that enforces business payroll calculation logic with secure database storage.",
  },
  {
    id: "film-production-db",
    title: "Film Production Database System",
    subtitle: "Relational Database Architecture — Quiet Attic Films",
    description:
      "Architected and implemented a relational database solution using C# and Microsoft SQL Server, featuring multi-table relational schema modeling, referential integrity, and optimized reporting queries.",
    technologies: ["C#", "Microsoft SQL Server", "Relational Modeling", "T-SQL"],
    features: [
      "Relational schema modeling for productions, locations, crew, and client contracts",
      "Foreign key constraints and referential integrity enforcement",
      "T-SQL stored procedures and indexing for optimized query performance",
      "Desktop user interface for querying production records and scheduling",
    ],
  },
  {
    id: "evc-streams",
    title: "EVC Streams",
    subtitle: "UI/UX Architecture & Interactive Prototyping",
    description:
      "Created comprehensive user-centered wireframes, high-fidelity prototypes, and design systems for a multimedia streaming application using Figma.",
    technologies: ["Figma", "UI/UX Design", "Interactive Prototyping", "Design Systems"],
    features: [
      "Complete user journey mapping from onboarding to content playback",
      "Design system featuring accessible color palettes, typography scale, and components",
      "Interactive click-through prototype tested for ergonomic mobile navigation",
    ],
  },
];

// ----------------------------------------------------------------------------
// ACADEMIC CREDENTIALS — Confirmed Official Records (Item 1)
// ----------------------------------------------------------------------------
export interface Education {
  degree: string;
  field: string;
  institution: string;
  campus?: string;
  grade: string;
  status: string;
  period?: string;
}

export const education: Education[] = [
  {
    degree: "BSc (Hons) Computer Science",
    field: "Software Engineering",
    institution: "University of Wolverhampton",
    campus: "CINEC Campus, Malabe",
    grade: "Second Class Upper Division (2:1)",
    status: "Completed — Final Results Confirmed",
  },
  {
    degree: "Pearson BTEC Level 5 HND in Computing (Software Engineering)",
    field: "Computing (Software Engineering)",
    institution: "Pearson BTEC",
    campus: "ESOFT Metro Campus, Kurunegala",
    grade: "Awarded",
    status: "Completed",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  status: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    status: "Completed",
    icon: "Award",
  },
  {
    title: "Computer Hardware Course — NVQ Level 4",
    issuer: "National Vocational Qualification",
    status: "Completed",
    icon: "GraduationCap",
  },
  {
    title: "Computer Hardware Course — NVQ Level 3",
    issuer: "National Vocational Qualification",
    status: "Completed",
    icon: "GraduationCap",
  },
  {
    title: "Certificate Course in Computer Science",
    issuer: "National Institute of Business Management (NIBM)",
    status: "Completed",
    icon: "BookOpen",
  },
];

export const careerValue = [
  {
    title: "Enterprise IT Support",
    description:
      "Reliable first and second level support for 250+ enterprise users with structured incident logging.",
    icon: "Headphones",
  },
  {
    title: "Infrastructure Thinking",
    description:
      "Hands-on expertise across fiber networking, Windows Server administration, virtualization, and continuity.",
    icon: "Server",
  },
  {
    title: "Structured Troubleshooting",
    description:
      "Methodical diagnosis and resolution of hardware, software, network, and peripheral issues.",
    icon: "Wrench",
  },
  {
    title: "Operational Continuity",
    description:
      "Experience configuring secondary backup connectivity and failover routing strategies.",
    icon: "ShieldCheck",
  },
  {
    title: "Vendor & Team Coordination",
    description: "Coordinating with hardware vendors, ISP engineers, and departmental heads.",
    icon: "Users",
  },
  {
    title: "Software Engineering Rigor",
    description:
      "BSc (Hons) 2:1 software engineering background applied to script automation and internal tooling.",
    icon: "TrendingUp",
  },
];

export const whyHireMe = [
  "8+ years of practical IT support and infrastructure experience",
  "Proven daily support for 250+ enterprise staff and computer labs",
  "Cisco Certified Network Associate (CCNA) qualification",
  "Active Directory, Group Policy, and Microsoft 365 administration",
  "Virtualization management with VMware ESXi and Hyper-V",
  "Campus-wide fiber network routing, switching, and failover design",
  "Confirmed BSc (Hons) Computer Science — Second Class Upper Division (2:1)",
  "Pearson BTEC Level 5 HND in Computing (Software Engineering)",
  "Structured troubleshooting methodology and documentation hygiene",
  "Bridge between IT operations and software engineering",
];

export const workflow = [
  { step: "01", title: "Incident / Requirement Identification" },
  { step: "02", title: "Diagnostic Assessment" },
  { step: "03", title: "Root Cause Analysis" },
  { step: "04", title: "Solution & Change Planning" },
  { step: "05", title: "Controlled Implementation" },
  { step: "06", title: "Verification & Testing" },
  { step: "07", title: "Technical Documentation" },
  { step: "08", title: "Post-Incident Monitoring" },
];

export const profileLastUpdated = "2026-12-22";

export const knowsAboutTopics = [
  "Enterprise IT Support",
  "Systems Administration",
  "Network Infrastructure",
  "IT Infrastructure Management",
  "Software Engineering",
  "Windows Server Administration",
  "Active Directory Domain Services",
  "Group Policy Management (GPO)",
  "Microsoft 365 Administration",
  "Exchange Online",
  "VMware ESXi & vSphere",
  "Microsoft Hyper-V",
  "Cisco Routing & Switching",
  "CCNA Networking",
  "Fiber Optic Network Infrastructure",
  "VLAN Segmentation",
  "TCP/IP & Subnetting",
  "DHCP & DNS",
  "Firewalls & VPNs",
  "Multi-Factor Authentication (MFA)",
  "Identity and Access Management (IAM)",
  "Endpoint Security",
  "Backup and Disaster Recovery",
  "ERP System Support",
  "IT Asset Management",
  "Hardware Diagnostics & Troubleshooting",
  "Wireshark Packet Analysis",
  "Python",
  "SQL",
  "Microsoft SQL Server",
  "Java",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Flutter & Dart",
  "Firebase",
  "C# (.NET)",
  "UI/UX Design & Prototyping",
] as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;
