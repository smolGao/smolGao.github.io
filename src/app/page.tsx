import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  return (
    <main id="main" className="shell">
      <Hero />
      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected Work</h2>
        <ProjectCard
          href="/projects/personal-portfolio"
          title="Personal Portfolio"
          description="An English-language portfolio built around a custom Canvas 2D
            interaction."
        />
      </section>
    </main>
  );
}
