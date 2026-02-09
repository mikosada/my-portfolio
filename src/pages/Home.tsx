import ThemeToggle from "../components/ThemeToggle";
import Background from "../components/Background";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import SkillsSection from "../components/SkillsSection";
import ProjectSection from "../components/ProjectSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Theme */}
      <ThemeToggle />

      {/* Background */}
      <Background />

      {/* Navbar */}
      <Navbar />

      {/* Main */}
      <main>
        <Hero />
        <AboutMe />
        <SkillsSection />
        <ProjectSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
