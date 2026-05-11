// This is the main page of your portfolio.
// In Next.js App Router, every file called page.tsx inside the /app folder
// becomes a URL route. This one (app/page.tsx) maps to your root URL: "/"
//
// We import each section as its own component and stack them vertically.
// This keeps the code organised — each section lives in its own file.

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
