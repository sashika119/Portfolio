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
  photoUrl: "/sashika-chandrasekara.jpg",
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
    description:
      "1st and 2nd level helpdesk operations, incident resolution, hardware/software diagnostics, and IT asset lifecycle management.",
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
    description:
      "Enterprise routing, switching, fiber optic cabling, VLAN segmentation, LAN/router maintenance, and CCTV/NVR systems.",
    skills: [
      "Fiber Optics",
      "Cisco Routing & Switching",
      "VLAN",
      "TCP/IP",
      "DHCP",
      "CCTV & NVR",
      "Aruba / HPE Switching",
      "DNS & WLAN Architecture",
      "Firewalls & VPNs",
    ],
  },
  {
    category: "Systems Administration",
    icon: "Server",
    description:
      "Windows Server environments, Active Directory domain management, Group Policy enforcement, Linux setup, and enterprise messaging.",
    skills: [
      "Windows Server 2016 / 2019",
      "Active Directory",
      "Group Policy (GPO)",
      "Microsoft 365 Administration",
      "Exchange Online",
      "Linux",
      "Server Migration & Upgrades",
      "User & Access Provisioning",
    ],
  },
  {
    category: "Virtualization and Backup",
    icon: "Cpu",
    description:
      "Hypervisor deployment, virtual machine provisioning, data backup procedures, and disaster recovery readiness.",
    skills: [
      "VMware ESXi",
      "Hyper-V",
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
    description:
      "Microsoft 365 cloud services, identity governance, multi-factor authentication, endpoint protection, and patch compliance.",
    skills: [
      "Microsoft 365",
      "Exchange Online",
      "MFA",
      "Firebase",
      "CrowdStrike",
      "Bitdefender GravityZone",
      "Identity & Access Management (IAM)",
      "Security Patch Management",
    ],
  },
  {
    category: "Monitoring and Troubleshooting",
    icon: "Activity",
    description:
      "Structured troubleshooting, network diagnostics, packet analysis, uptime monitoring, and root cause analysis.",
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
    category: "Software and Web Development",
    icon: "Code",
    description:
      "Cross-platform mobile, desktop, and web development using modern languages, REST APIs, and API testing workflows.",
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
      "Postman",
    ],
  },
  {
    category: "Database and Design",
    icon: "Database",
    description:
      "Relational database modeling, SQL query optimization, business intelligence reporting, and interactive UI/UX prototyping.",
    skills: [
      "Microsoft SQL Server",
      "MySQL",
      "Power BI",
      "Figma UI/UX",
      "Cloud Firestore",
      "Relational Schema Design",
      "SQL Query Optimization",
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
    period: "November 2023 – Present",
    startDate: "2023-11",
    endDate: "Present",
    current: true,
    highlights: [
      "1st and 2nd level IT support for 250+ staff members and hundreds of students across multiple campus facilities.",
      "Campus-wide fiber network project: configured primary and secondary backup fiber links with routing failover.",
      "Active Directory administration on Windows Server 2019, including user lifecycle and security auditing.",
      "Group Policy Object (GPO) configuration and enforcement for baseline security and computer lab standardization.",
      "Microsoft 365 administration covering Exchange Online, MFA policy rollouts, account provisioning, and mailbox backups.",
      "Virtualization management across VMware ESXi and Hyper-V platforms supporting internal enterprise services.",
      "ERP system support, daily database backup monitoring, and user authorization administration.",
      "IT asset management, hardware lifecycle deployment, software license compliance, and vendor coordination.",
      "IP telephony and VoIP infrastructure maintenance, extension provisioning, and network connectivity support.",
      "Comprehensive management of multiple computer laboratories with software deployments, maintenance, and SOP documentation.",
    ],
    infrastructureHighlights: [
      "Active Directory & GPO",
      "Windows Server 2019",
      "Microsoft 365 & MFA",
      "VMware ESXi & Hyper-V",
      "Fiber Network Infrastructure",
      "ERP Support",
      "IP Telephony & VoIP",
      "250+ Users Supported",
    ],
  },
  {
    company: "Global System Solutions International",
    role: "QA Systems Technician",
    period: "January 2019 – August 2023",
    startDate: "2019-01",
    endDate: "2023-08",
    highlights: [
      "Production and testing systems support with technical validation of enterprise systems and software modules.",
      "Hardware and software troubleshooting, cross-platform issue recreation, and structured bug tracking.",
      "Network device maintenance and verification of connectivity and operating system deployment integrity.",
      "Database performance monitoring and verification alongside regular data backup procedures.",
      "Quality monitoring process automation, release verification, and technical support documentation.",
    ],
  },
  {
    company: "Charlton Business Centre – Kandy",
    role: "Senior Computer Technician",
    period: "November 2013 – December 2016",
    startDate: "2013-11",
    endDate: "2016-12",
    highlights: [
      "Desktop computer assembly, custom builds, driver optimization, and peripheral installation.",
      "Hardware troubleshooting for desktop computers, servers, and corporate networking equipment.",
      "Windows and Linux operating system installation, configuration, and maintenance.",
      "LAN installation and maintenance, structured cabling, and router and network troubleshooting.",
      "Direct technical support for corporate and retail clients, resolving hardware failures and data recovery needs.",
    ],
  },
  {
    company: "E Line Technologies",
    role: "Computer Hardware Technician Trainee",
    period: "July 2013 – November 2013",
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
    subtitle: "AI-Powered Nutrition Detector & Meal Planner",
    description:
      "Flutter mobile application for nutrition tracking and meal planning featuring Firebase Authentication, Cloud Firestore real-time storage, Python calculation logic, Flask APIs, and chatbot-based risk alerts.",
    technologies: [
      "Flutter",
      "Firebase Authentication",
      "Cloud Firestore",
      "Python",
      "Flask APIs",
    ],
    features: [
      "User authentication and personal profile management via Firebase Authentication",
      "Real-time dietary data logging stored in Cloud Firestore",
      "Python calculation logic delivered through Flask REST APIs",
      "Chatbot-based nutritional risk alerts",
      "Interactive meal planning and dietary intake tracking",
    ],
    problem:
      "Users often struggle to maintain structured nutrition logs and understand dietary risk factors without complex software.",
    solution:
      "Developed a Flutter mobile application combining Firebase Authentication, Firestore, Python calculation logic, Flask APIs, and chatbot-based risk alerts for accessible dietary tracking.",
    architecture:
      "Flutter Mobile UI → Firebase Authentication & Cloud Firestore → Python Calculation Logic / Flask APIs → Chatbot-Based Risk Alerts",
  },
  {
    id: "payroll-management",
    title: "Employee Payroll Management System",
    subtitle: "Griffindo Toys — GUI-Based Payroll Application",
    description:
      "GUI-based payroll management system developed using C#, Visual Studio, and Microsoft SQL Server for structured salary calculations and employee record keeping.",
    technologies: ["C#", "Visual Studio", "Microsoft SQL Server"],
    features: [
      "Employee records management (creation, updates, departmental sorting)",
      "Automated salary, allowance, overtime, and deduction calculation engine",
      "Role-based access authentication and user privilege management",
      "Normalized Microsoft SQL Server database with parameterized queries",
    ],
    problem:
      "Manual payroll calculations were time-consuming, prone to human calculation errors, and lacked structured record storage.",
    solution:
      "Developed a GUI-based desktop application in Visual Studio using C# and Microsoft SQL Server to automate payroll calculations and maintain employee records.",
  },
  {
    id: "film-production-db",
    title: "Film Production Database System",
    subtitle: "Quiet Attic Films — Relational Database Solution",
    description:
      "Relational database solution built using C# and Microsoft SQL Server, featuring multi-table schema modeling, referential integrity, and structured reporting queries.",
    technologies: ["C#", "Microsoft SQL Server", "Relational Modeling", "SQL"],
    features: [
      "Relational schema modeling for productions, locations, crew, and client contracts",
      "Foreign key constraints and referential integrity enforcement",
      "SQL queries and relational optimization for record management",
      "Desktop interface for querying production records and scheduling",
    ],
  },
  {
    id: "evc-streams",
    title: "EVC Streams",
    subtitle: "UI/UX Design & Interactive Prototyping",
    description:
      "UI/UX design project involving user-centered wireframes and interactive prototypes created using Figma.",
    technologies: ["Figma", "UI/UX Design", "Wireframing", "Interactive Prototyping"],
    features: [
      "User-centered wireframes and user journey mapping",
      "Reusable UI component structure and visual hierarchy",
      "Interactive click-through prototype created in Figma",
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
    period: "September 2025 – October 2026",
  },
  {
    degree: "Pearson BTEC Level 5 Higher National Diploma in Computing (Software Engineering)",
    field: "Computing (Software Engineering)",
    institution: "Pearson BTEC",
    campus: "ESOFT Metro Campus, Kurunegala",
    grade: "Awarded",
    status: "Completed",
    period: "2023 – 2025",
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
  "IT Support",
  "IT Infrastructure",
  "Network Administration",
  "Fiber Optic Networking",
  "Cisco Routing and Switching",
  "Enterprise IT Operations",
  "IT Service Operations",
  "Systems Administration",
  "Network Infrastructure",
  "Technical Troubleshooting",
  "CCNA Networking",
  "VLAN",
  "TCP/IP",
  "DHCP",
  "CCTV and NVR",
  "Aruba / HPE Switching",
  "Windows Server",
  "Active Directory",
  "Group Policy (GPO)",
  "VMware ESXi",
  "Hyper-V",
  "Linux",
  "Microsoft 365",
  "Exchange Online",
  "MFA",
  "Firebase",
  "CrowdStrike",
  "Bitdefender GravityZone",
  "ERP Systems",
  "IT Asset Management",
  "IP Telephony & VoIP",
  "Backup and Disaster Recovery",
  "Python",
  "Flutter",
  "Java",
  "C#",
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "SQL",
  "Postman",
  "SQL Server",
  "MySQL",
  "Power BI",
  "Figma UI/UX",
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
