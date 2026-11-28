import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Collections of all projects in one page.",
};

export default function Projects() {
  return (
    <main id="main" className="shell inner-page">
      <h1>Projects</h1>
      <ProjectCard
          href="/projects/personal-portfolio"
          title="Personal Portfolio"
          description="An English-language portfolio built around a custom Canvas 2D
            interaction."
        />
    </main>
  );
}
