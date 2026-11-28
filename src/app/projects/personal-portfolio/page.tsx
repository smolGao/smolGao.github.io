import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "Design and implementation of the WG. portfolio.",
};

export default function PersonalPortfolio() {
  return (
    <main id="main" className="shell inner-page">
      <h1>Personal Portfolio</h1>
      <p>
        A place for recruiters to browse my work and for me to experiment with
        interactive web design.
      </p>
      <h2>Design</h2>
      <p>
        The homepage pairs a short introduction with an interactive particle
        network. On smaller screens, the visual sits below the project links so
        the introduction remains the first thing visitors see.
      </p>
      <h2>Implementation</h2>
      <p>
        Next.js renders the page content, and a TypeScript client component
        handles the Canvas 2D drawing. The canvas responds to pointer movement,
        adapts its density to the available space, and offers a pause control.
      </p>
      <p>
        I use <code>requestAnimationFrame</code> to redraw the particle network
        as it moves. Sine and cosine give each particle a gentle drift around
        its starting position. Particles connect when they are close enough,
        using a distance threshold that scales with the canvas width up to 106
        pixels.
      </p>
      <p>
        In the first version, the particles could jump to new positions when
        visitors resumed playback because the browser clock kept advancing
        during the pause. I fixed this by saving the animation time in a React
        ref and using the first frame after Play as a fresh timestamp baseline.
        The network picks up where it left off because only the time between
        frames while playing advances the animation.
      </p>
      <Button href="/projects" variant="secondary">
        All Projects <span aria-hidden="true">↗</span>
      </Button>
    </main>
  );
}
