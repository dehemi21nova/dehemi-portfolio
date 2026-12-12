
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";

import EducationSection from "@/components/sections/education";
import VolunteeringSection from "@/components/sections/volunteering";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import CertificationsSection from "@/components/sections/certifications";
import ResearchSection from "@/components/sections/research";
import BlogSection from "@/components/sections/blog";
import ContactSection from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="ambient-glow min-h-screen">

      <Navbar />

      <main className="pt-16">

        <HeroSection />

        <AboutSection />

        <EducationSection />

        <VolunteeringSection />

        <SkillsSection />

        <ProjectsSection />

        <CertificationsSection />

        <ResearchSection />

        <BlogSection />

        <ContactSection />

      </main>

      <Footer />

    </div>
  );
}
