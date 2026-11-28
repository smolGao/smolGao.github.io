import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "WG. | Software Developer", template: "%s | WG." },
  description: "A software development portfolio and a space for creative experiments on the web.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        {children}
        <footer className="shell site-footer"><span>WG. / Portfolio</span><a href="#top">Back to top ↑</a></footer>
      </body>
    </html>
  );
}
