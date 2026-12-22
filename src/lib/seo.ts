import {
  certifications,
  education,
  knowsAboutTopics,
  profile,
  projects,
  type Project,
} from "@/data/profile";

export const SITE_URL = profile.liveUrl;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`;

export function buildPersonSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: profile.alternateName,
    givenName: profile.firstName,
    familyName: profile.lastName,
    url: `${SITE_URL}/`,
    mainEntityOfPage: {
      "@id": PROFILE_PAGE_ID,
    },
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}${profile.photoUrl}`,
      width: 767,
      height: 1024,
      caption: profile.photoAlt,
    },
    jobTitle: [
      "System Support Assistant",
      "IT Infrastructure & Systems Professional",
      "IT Support, Systems Administration, Network Infrastructure and Software Engineering Professional",
    ],
    description: profile.summary,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressRegion: "North Western Province",
      addressCountry: profile.countryCode,
    },
    homeLocation: {
      "@type": "Place",
      name: profile.location,
    },
    worksFor: {
      "@type": "Organization",
      name: "National Institute of Business Management (NIBM)",
      location: {
        "@type": "Place",
        name: profile.location,
      },
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Wolverhampton",
      },
      {
        "@type": "EducationalOrganization",
        name: "CINEC Campus, Malabe",
      },
      {
        "@type": "EducationalOrganization",
        name: "Pearson BTEC",
      },
      {
        "@type": "EducationalOrganization",
        name: "ESOFT Metro Campus, Kurunegala",
      },
    ],
    hasCredential: [
      ...education.map((edu) => ({
        "@type": "EducationalOccupationalCredential",
        name: edu.degree.includes(edu.field)
          ? edu.degree
          : `${edu.degree} — ${edu.field}`,
        credentialCategory: "degree",
        educationalLevel: edu.degree.includes("BSc")
          ? "Bachelor's Degree"
          : "Higher National Diploma (Level 5)",
        recognizedBy: {
          "@type": "Organization",
          name: edu.institution,
        },
        ...(edu.grade ? { description: edu.grade } : {}),
      })),
      ...certifications.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: cert.issuer,
        },
      })),
    ],
    knowsAbout: [...knowsAboutTopics],
    sameAs: [profile.linkedin, profile.github],
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: `${profile.name} (${profile.alternateName}) — Official Portfolio`,
    alternateName: [
      "Sashika Chandrasekara Portfolio",
      "Sashika Sameera Portfolio",
    ],
    description: profile.summary,
    inLanguage: "en",
    publisher: {
      "@id": PERSON_ID,
    },
    about: {
      "@id": PERSON_ID,
    },
  };
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonSchema(),
      buildWebSiteSchema(),
      {
        "@type": "ProfilePage",
        "@id": PROFILE_PAGE_ID,
        url: `${SITE_URL}/`,
        name: `${profile.name} (${profile.alternateName}) | IT Infrastructure, Systems & Software Engineering Portfolio`,
        description: profile.summary,
        inLanguage: "en",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": PERSON_ID,
        },
        mainEntity: {
          "@id": PERSON_ID,
        },
        hasPart: {
          "@type": "ItemList",
          name: "Featured Projects & Infrastructure Implementations",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${SITE_URL}/projects/${project.id}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ],
      },
    ],
  };
}

export function buildAboutProfileJsonLd() {
  const pageUrl = `${SITE_URL}/about-sashika-sameera`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonSchema(),
      buildWebSiteSchema(),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: `About ${profile.name} (${profile.alternateName}) | Official Professional Profile`,
        description: profile.summary,
        inLanguage: "en",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": PERSON_ID,
        },
        mainEntity: {
          "@id": PERSON_ID,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `About ${profile.alternateName}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildProjectJsonLd(project: Project) {
  const projectUrl = `${SITE_URL}/projects/${project.id}`;
  const isInfrastructure = project.id === "campus-network";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isInfrastructure ? "TechArticle" : "CreativeWork",
        "@id": `${projectUrl}#project`,
        name: project.title,
        headline: project.title,
        alternativeHeadline: project.subtitle,
        description: project.description,
        url: projectUrl,
        inLanguage: "en",
        author: {
          "@id": PERSON_ID,
          "@type": "Person",
          name: profile.name,
          alternateName: profile.alternateName,
          url: `${SITE_URL}/`,
        },
        creator: {
          "@id": PERSON_ID,
        },
        publisher: {
          "@id": PERSON_ID,
        },
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        keywords: project.technologies.join(", "),
        about: project.technologies.map((tech) => ({
          "@type": "Thing",
          name: tech,
        })),
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": projectUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${projectUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
