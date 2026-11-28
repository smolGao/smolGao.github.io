import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = { title: "About", description: "About the developer behind WG." };

export default function About() {
  return (
    <main id="main" className="shell inner-page">
      <h1>About Me</h1>
      <p>I’m a software developer interested in building intuitive web experiences and exploring how code can make an interface more engaging.</p>
      <p>Outside software, my interests include photography and writing.</p>
      <Button href="/#work">Explore Projects <span aria-hidden="true">↗</span></Button>
    </main>
  );
}
