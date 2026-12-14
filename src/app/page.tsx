import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { NotesSection } from "@/components/NotesSection";
import { SocialsFooter } from "@/components/SocialsFooter";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <ProjectsSection />
        <ExperienceSection />
        <NotesSection />
        <SocialsFooter />
      </main>
    </>
  );
}
