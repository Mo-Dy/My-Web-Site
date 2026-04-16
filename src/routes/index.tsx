import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { StatsSection } from "../components/StatsSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { EducationSection } from "../components/EducationSection";
import { CVDownloadSection } from "../components/CVDownloadSection";
import { ContactSection } from "../components/ContactSection";
import { ChatWidget } from "../components/ChatWidget";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Mohamed Abd El-Wahab | Data Analyst Supervisor" },
      { name: "description", content: "Data Analyst Supervisor specializing in enterprise dashboards, KPI frameworks, and data-driven solutions. Based in Riyadh, Saudi Arabia." },
      { property: "og:title", content: "Mohamed Abd El-Wahab | Data Analyst Supervisor" },
      { property: "og:description", content: "Transforming complex datasets into strategic insights. Enterprise dashboards, AI agents, and data analytics leadership." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection onOpenChat={() => setChatOpen(true)} />
        <StatsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CVDownloadSection />
        <ContactSection />
      </main>
      <Footer />
      <ChatWidget isOpen={chatOpen} onToggle={() => setChatOpen(!chatOpen)} />
    </>
  );
}
