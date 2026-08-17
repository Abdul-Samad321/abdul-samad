import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import About from "./components/AboutMe";
import MySkills from "./components/MySkills";
import EducationExperience from "./components/EducationExperience";
import MyServices from "./components/MyServices";
import MyProjects from "./components/MyProjects";
import MyContact from "./components/MyContact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black">
        <style>
          {`
            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .animate-spin-slow {
              animation: spin-slow 2s linear infinite;
            }
          `}
        </style>

        {/* Glowing background */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-blue-500 opacity-30 animate-pulse blur-3xl"></div>

        <div className="relative flex flex-col items-center">
          <svg
            className="h-16 w-16 animate-spin-slow stroke-white"
            viewBox="0 0 256 256"
          >
            <line x1="128" y1="32" x2="128" y2="64" strokeWidth="24" />
            <line x1="195.9" y1="60.1" x2="173.3" y2="82.7" strokeWidth="24" />
            <line x1="224" y1="128" x2="192" y2="128" strokeWidth="24" />
            <line x1="195.9" y1="195.9" x2="173.3" y2="173.3" strokeWidth="24" />
            <line x1="128" y1="224" x2="128" y2="192" strokeWidth="24" />
            <line x1="60.1" y1="195.9" x2="82.7" y2="173.3" strokeWidth="24" />
            <line x1="32" y1="128" x2="64" y2="128" strokeWidth="24" />
            <line x1="60.1" y1="60.1" x2="82.7" strokeWidth="24" />
          </svg>

          <p className="mt-6 text-white text-lg font-semibold animate-pulse">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  // MAIN APP
  return (
    <div className="relative">
      <Navbar />

      <section id="home">
        <HeroSection />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <MySkills />
      </section>

      <section id="resume">
        <EducationExperience />
      </section>

      <section id="services">
        <MyServices />
      </section>

      <section id="projects">
        <MyProjects />
      </section>

      <section id="contact">
        <MyContact />
      </section>

      <Footer />

      {/* WhatsApp Icon */}
      <a
        href="https://wa.me/923281559380"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}

export default App;