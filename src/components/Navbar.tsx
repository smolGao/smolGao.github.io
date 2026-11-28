import Link from "next/link";

export function Navbar() {
  return (
    <header id="top" className="shell site-header">
      <Link href="/" className="wordmark" aria-label="WG. home">WG<span>.</span></Link>
      <nav aria-label="Main navigation" className="flex items-center gap-5 sm:gap-9">
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
