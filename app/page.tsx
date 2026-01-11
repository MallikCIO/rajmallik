import Link from "next/link";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Activities from "@/components/Activities";

export default function Home() {
  return (
    <main id="home" className="bg-[#121212] min-h-screen">
      <div className="relative">
        {/* The ScrollyCanvas takes up space (500vh) */}
        <ScrollyCanvas />

        {/* Overlay sits on top of the ScrollyCanvas area */}
        <Overlay />
      </div>

      {/* Projects appear after the scroll sequence */}
      {/* Projects appear after the scroll sequence */}
      <Projects />

      {/* Activities Section */}
      <Activities />

      {/* About Me Section */}
      <About />

      {/* Contact Section */}
      <Contact />
    </main>
  );
}
