import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Credentials from "@/components/sections/Credentials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SplashScreen from "@/components/SplashScreen";
import { profile } from "@/data/profile";
import { buildHomeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "Sashika Chandrasekara (Sashika Sameera) | IT Professional Portfolio",
  },
  description:
    "Explore the professional portfolio of Sashika Chandrasekara, also known as Sashika Sameera. Discover 8+ years of IT experience, Systems Administration, Network Infrastructure, CCNA certification, education, technical expertise and professional projects.",
  alternates: {
    canonical: `${profile.liveUrl}/`,
  },
  openGraph: {
    type: "profile",
    url: `${profile.liveUrl}/`,
    firstName: profile.firstName,
    lastName: profile.lastName,
    title:
      "Sashika Chandrasekara (Sashika Sameera) | IT Professional Portfolio",
    description:
      "Explore the professional portfolio of Sashika Chandrasekara, also known as Sashika Sameera. 8+ years of IT experience, Systems Administration, Network Infrastructure, CCNA, education & projects.",
    siteName: "Sashika Chandrasekara Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sashika Chandrasekara (Sashika Sameera) | IT Professional Portfolio",
    description:
      "Explore 8+ years of IT experience, Systems Administration, Network Infrastructure, CCNA certification, education, technical expertise and projects.",
  },
};

export default function Home() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SplashScreen />
      <Navbar />
      <main id="main-content" suppressHydrationWarning>
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
