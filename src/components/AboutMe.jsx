import React from "react";
import { FaRocket } from "react-icons/fa";
import img from "../Images/AbdulSamad.jpeg";
import { useTheme } from "./Contexpage/ThemeCreate";

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="about"
      className={`py-16 px-5 md:px-20 transition-colors duration-500 ${
        isDark ? "bg-[#0f172a] text-white" : "bg-white text-[#0f172a]"
      }`}
    >
      <div className="flex flex-col md:flex-row items-center gap-10">

        {/* LEFT SIDE - IMAGE */}
        <div className="relative flex justify-center flex-1">
          {/* Outer Circle */}
          <div className="w-80 h-80 rounded-full border-4 border-dashed border-cyan-400 flex items-center justify-center">

            {/* Inner Image */}
            <div className="w-72 h-72 rounded-full overflow-hidden shadow-lg">
              <img
                src={img}
                alt="about"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Experience Badge */}
          <div className="absolute top-6 right-10 bg-cyan-400 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md">
            1+ Years Exp
          </div>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="flex-1">
          <p className="text-xs tracking-widest text-cyan-400 uppercase mb-2">
            The Developer Behind The Screen
          </p>

          <h2 className="text-4xl font-bold mb-4">
            About Me<span className="text-cyan-400">.</span>
          </h2>

          <div className="w-12 h-1 bg-cyan-400 mb-6"></div>

          <p className="mb-4 leading-relaxed">
            I'm <span className="font-semibold">Abdul Samad</span>, a dedicated Full Stack Developer who turns complex problems into elegant, pixel-perfect digital solutions.
          </p>

          <p className="mb-6 leading-relaxed">
            I don't just build websites—I build digital foundations that perform. From interactive React applications to high-performance interfaces, my goal is to create products that deliver real-world value.
          </p>

          <button
            className="relative overflow-hidden border-2 border-[#38bdf8] text-[#38bdf8] px-4 py-2 sm:px-6 sm:py-3 
            rounded-full font-semibold text-sm sm:text-base flex items-center gap-2 
            transition-all duration-500 transform shadow-md group"
          >
            {/* Sliding background */}
            <span
              className="absolute inset-0 bg-[#38bdf8] scale-x-0 origin-left 
              group-hover:scale-x-100 transition-transform duration-500 ease-in-out"
            ></span>

            <FaRocket className="relative z-10 group-hover:text-white transition-colors duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              Learn my Journey
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;