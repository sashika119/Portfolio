import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Experience from "@/components/sections/Experience";
import Infrastructure from "@/components/sections/Infrastructure";
import Workflow from "@/components/sections/Workflow";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import WhyHireMe from "@/components/sections/WhyHireMe";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SplashScreen from "@/components/SplashScreen";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <main suppressHydrationWarning>
        <Hero />
        <Metrics />
        <About />
        <Expertise />
        <Experience />
        <Infrastructure />
        <Workflow />
        <Projects />
        <Education />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
