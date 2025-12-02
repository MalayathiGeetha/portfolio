import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CurrentlyWorking from "@/components/CurrentlyWorking";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <CurrentlyWorking />
      <Projects />
      <Experience />
      <Achievements />
      <Footer />
    </main>
  );
}

