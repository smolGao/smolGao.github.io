import { Button } from "./Button";
import { ParticleCanvas } from "./ParticleCanvas";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Software Developer</p>
        <h1 id="hero-title">Building thoughtful <span>digital experiences.</span></h1>
        <p className="intro">I’m a software developer who enjoys turning complex ideas into intuitive, functional, and engaging experiences.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="#work"><span aria-hidden="true">↗</span> View My  Works </Button>
          <Button href="/about" variant="outline">About Me</Button>
        </div>
      </div>
      <ParticleCanvas />
    </section>
  );
}
