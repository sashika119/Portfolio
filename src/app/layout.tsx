import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sashika-sameera.vercel.app"),
  title: "Sashika Chandrasekara | IT Infrastructure & Systems Professional",
  description:
    "Explore Sashika Chandrasekara's professional portfolio, featuring enterprise IT support, network infrastructure, systems administration, virtualization, CCNA certification, and software engineering projects.",
  keywords: [
    "IT Support",
    "Systems Administrator",
    "Network Engineer",
    "IT Infrastructure",
    "Systems Administration",
    "Microsoft 365",
    "Active Directory",
    "CCNA",
    "VMware",
    "Hyper-V",
    "Network Infrastructure",
    "Sri Lanka IT Professional",
    "Software Engineering",
  ],
  authors: [{ name: "Sashika Chandrasekara" }],
  alternates: {
    canonical: "https://sashika-sameera.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sashika-sameera.vercel.app",
    title: "Sashika Chandrasekara | IT Infrastructure & Systems Professional",
    description:
      "Explore Sashika Chandrasekara's professional portfolio, featuring enterprise IT support, network infrastructure, systems administration, virtualization, CCNA certification, and software engineering projects.",
    siteName: "Sashika Chandrasekara Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 767,
        height: 1024,
        alt: "Sashika Chandrasekara — IT Infrastructure & Systems Professional",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sashika-sameera.vercel.app/#person",
      name: "Sashika Chandrasekara",
      jobTitle: "IT Infrastructure & Systems Professional",
      url: "https://sashika-sameera.vercel.app",
      image: "https://sashika-sameera.vercel.app/profile.jpg",
      sameAs: [
        "https://www.linkedin.com/in/sashika-sameera",
        "https://github.com/sashika119",
      ],
      worksFor: {
        "@type": "Organization",
        name: "National Institute of Business Management (NIBM)",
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
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Cisco Certified Network Associate (CCNA)",
          credentialCategory: "Certification",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "BSc (Hons) Computer Science (Software Engineering)",
          credentialCategory: "Degree",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://sashika-sameera.vercel.app/#website",
      url: "https://sashika-sameera.vercel.app",
      name: "Sashika Chandrasekara Portfolio",
      publisher: {
        "@id": "https://sashika-sameera.vercel.app/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const clean = () => {
                    document.querySelectorAll('[bis_skin_checked]').forEach(el => el.removeAttribute('bis_skin_checked'));
                  };
                  clean();
                  const observer = new MutationObserver(mutations => {
                    for (const m of mutations) {
                      if (m.type === 'attributes' && m.attributeName === 'bis_skin_checked') {
                        m.target.removeAttribute('bis_skin_checked');
                      }
                    }
                  });
                  observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['bis_skin_checked'] });
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${manrope.variable} min-h-screen flex flex-col font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
