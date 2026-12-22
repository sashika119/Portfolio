import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import AmbientVideoBackground from "@/components/AmbientVideoBackground";
import { profile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.liveUrl),
  applicationName: "Sashika Chandrasekara Portfolio",
  title: {
    default:
      "Sashika Chandrasekara (Sashika Sameera) | IT Infrastructure, Systems & Software Engineering",
    template: "%s | Sashika Chandrasekara",
  },
  description:
    "Official portfolio of Sashika Chandrasekara (Sashika Sameera), an IT Support, Systems Administration, Network Infrastructure, and Software Engineering Professional in Kurunegala, Sri Lanka with 8+ years of experience, CCNA certification, and BSc (Hons) Computer Science (2:1).",
  keywords: [
    "Sashika Chandrasekara",
    "Sashika Sameera",
    "Sashika Sameera Portfolio",
    "Sashika Chandrasekara IT Professional",
    "Sashika Sameera System Support Engineer",
    "Sashika Sameera IT Infrastructure",
    "Sashika Chandrasekara Software Engineering",
    "IT Support",
    "Systems Administration",
    "Network Infrastructure",
    "IT Infrastructure",
    "Microsoft 365",
    "Active Directory",
    "VMware ESXi",
    "Hyper-V",
    "CCNA",
    "NIBM Kurunegala",
    "Sri Lanka IT Professional",
  ],
  authors: [
    { name: profile.name, url: `${profile.liveUrl}/` },
    { name: profile.alternateName, url: profile.linkedin },
  ],
  creator: profile.name,
  publisher: profile.name,
  category: "Technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${profile.liveUrl}/`,
    title:
      "Sashika Chandrasekara (Sashika Sameera) | IT Infrastructure, Systems & Software Engineering",
    description:
      "Official portfolio of Sashika Chandrasekara (Sashika Sameera) — 8+ years in enterprise IT support, systems administration, network infrastructure, virtualization, CCNA certification, and software engineering.",
    siteName: "Sashika Chandrasekara Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sashika Chandrasekara (Sashika Sameera) | IT Infrastructure & Systems",
    description:
      "IT Support, Systems Administration, Network Infrastructure & Software Engineering Professional in Kurunegala, Sri Lanka. 8+ years experience | CCNA | BSc (Hons) 2:1.",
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
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
          },
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth dark"
      style={{ colorScheme: "dark", backgroundColor: "#0a0e17" }}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Profile Summary"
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
        <AmbientVideoBackground />
        <CustomCursor />
        <div className="relative z-10 flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
