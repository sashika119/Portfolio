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
    "Sashika Chandrasekara is an IT Professional with 8+ years of experience in IT Support, Systems Administration, Network Infrastructure and Enterprise IT Operations.",
  keywords: [
    "IT Support",
    "System Administrator",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sashika-sameera.vercel.app",
    title: "Sashika Chandrasekara | IT Infrastructure & Systems Professional",
    description:
      "Sashika Chandrasekara is an IT Professional with 8+ years of experience in IT Support, Systems Administration, Network Infrastructure and Enterprise IT Operations.",
    siteName: "Sashika Chandrasekara Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 767,
        height: 1024,
        alt: "Sashika Chandrasekara",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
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
