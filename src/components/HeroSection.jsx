import { Fragment, useEffect } from "react";
import {
  FaPaperPlane,
  FaRocket,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import Hero from "../Images/AbdulSamad.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "./Contexpage/ThemeCreate";

const HeroSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  const socialLinks = [
    {
      icon: <FaFacebookF className="h-5 w-5" />,
      onClick: () => window.open("https://facebook.com", "_blank"),
      color: "hover:bg-blue-600 hover:shadow-[0_0_15px_#2563eb]",
      aos: "flip-left",
    },
    {
      icon: <FaLinkedinIn className="h-5 w-5" />,
      onClick: () =>
        window.open("https://linkedin.com/in/abdul-samad-93b36636a/", "_blank"),
      color: "hover:bg-blue-500 hover:shadow-[0_0_15px_#38bdf8]",
      aos: "flip-up",
    },
    {
      icon: <FaGithub className="h-5 w-5" />,
      onClick: () =>
        window.open("https://github.com/Abdul-Samad321", "_blank"),
      color: "hover:bg-gray-800 hover:shadow-[0_0_15px_#6b7280]",
      aos: "flip-right",
    },
  ];

  return (
    <Fragment>
      <section
        id="home"
        className={`relative flex justify-center items-center min-h-screen px-6 sm:px-8 md:px-12 lg:px-20 overflow-hidden pt-10 sm:pt-20 transition-all duration-500
        ${isDark ? "bg-[#0f172a] text-white" : "bg-white text-[#0f172a]"}`}
      >
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 w-full max-w-7xl z-10 py-20">

          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2 text-center md:text-start">

            <span
              data-aos="fade-down"
              className="text-[#38bdf8] font-mono tracking-widest text-base sm:text-lg"
            >
              Hello, I'm
            </span>

            <h1
              data-aos="fade-right"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
              }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4 tracking-tight"
            >
              Abdul Samad
            </h1>

            <div
              data-aos="fade-left"
              className="text-lg sm:text-xl md:text-2xl font-medium mb-6 h-10 sm:h-12"
            >
              <span className={isDark ? "text-white" : "text-[#0f172a]"}>
                <Typewriter
                  words={[
                    "Full Stack Developer",
                    "Frontend Developer",
                    "Backend Developer",
                  ]}
                  loop
                  cursor
                  cursorStyle="|"
                  typeSpeed={80}
                  deleteSpeed={40}
                  delaySpeed={1000}
                />
              </span>
            </div>

            <p
              className={`text-base sm:text-lg mb-8 max-w-lg mx-auto md:mx-0 ${
                isDark ? "text-gray-100" : "text-gray-900"
              }`}
            >
              I design modern, responsive websites with clean code,
              <span className="text-[#38bdf8] font-semibold"> fluid animations </span>
              &
              <span className="text-[#0ea5e9] font-semibold"> intuitive user experiences</span>,
              delivering engaging digital solutions.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-row gap-3 sm:gap-4 mb-10 justify-center sm:justify-start">

              <button className="relative bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold flex items-center gap-2 transition-all duration-500 transform hover:scale-110 shadow-lg overflow-hidden group">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700"></span>
                <FaPaperPlane className="z-10" />
                <span className="z-10"> <a href="#contact">Contact Me</a> </span>
              </button>

              <button
                className={`relative overflow-hidden border-2 border-[#38bdf8] px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold flex items-center gap-2 transition-all duration-500 group
                ${isDark ? "text-[#38bdf8]" : "text-[#0ea5e9]"}`}
              >
                <span className="absolute inset-0 bg-[#38bdf8] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>
                <FaRocket className="relative z-10 group-hover:text-white" />
                <span className="relative z-10 group-hover:text-white">
                 <a href="#projects">View Projects</a> 
                </span>
              </button>
            </div>

            {/* SOCIAL */}
            <div>
              <h2
                data-aos="fade-down"
                className={`mb-4 text-sm sm:text-base ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Connect with me
              </h2>

              <div className="flex justify-center md:justify-start gap-4">
                {socialLinks.map((item, index) => (
                  <button
                    key={index}
                    data-aos={item.aos}
                    onClick={item.onClick}
                    className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full flex items-center justify-center text-white transition-all duration-500 transform hover:scale-110
                    ${isDark ? "bg-gray-800" : "bg-gray-200"} ${item.color}`}
                  >
                    {item.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE - PREMIUM ANIMATION */}
          <div
            data-aos="zoom-in"
            className="w-full md:w-1/2 flex justify-center relative mb-24"
          >
            <div className="relative h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] md:h-[420px] md:w-[420px] group">

              {/* OUTER RING */}
              <div className="absolute inset-0 rounded-full animate-[spin_14s_linear_infinite]">
                <div className="w-full h-full rounded-full border-2 border-[#0ea5e9]/40 shadow-[0_0_25px_#0ea5e9]" />
              </div>

              {/* MIDDLE RING */}
              <div className="absolute inset-3 rounded-full animate-[spin_reverse_20s_linear_infinite]">
                <div className="w-full h-full rounded-full border-2 border-dashed border-[#0ea5e9]/60" />
              </div>

              {/* INNER RING */}
              <div className="absolute inset-6 rounded-full animate-[spin_25s_linear_infinite]">
                <div className="w-full h-full rounded-full border border-[#0ea5e9]/30 blur-[1px]" />
              </div>

              {/* ORBIT DOT */}
              <div className="absolute inset-0 rounded-full animate-[spin_6s_linear_infinite]">
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#0ea5e9] rounded-full shadow-[0_0_15px_#0ea5e9]" />
              </div>

              {/* BACKGROUND GLOW */}
              <div className="absolute inset-0 rounded-full scale-110 opacity-0 group-hover:opacity-70 transition duration-700 bg-[#0ea5e9] blur-[90px]" />

              {/* IMAGE */}
              <img
                src={Hero}
                alt="Abdul Samad profile"
                className="relative w-full h-full object-cover rounded-full border-4 border-[#0ea5e9] shadow-2xl p-4 transition-all duration-700 group-hover:scale-105 group-hover:rotate-2"
              />

              {/* BADGES */}
              <div className="absolute top-3 left-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs sm:text-sm px-3 py-1 rounded-full shadow-lg">
                Full Stack Developer
              </div>

              <div className="absolute bottom-3 right-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs sm:text-sm px-3 py-1 rounded-full shadow-lg">
                MERN Stack Developer
              </div>
            </div>
          </div>
        </div>

        {/* ANIMATION KEYFRAMES */}
        <style jsx global>{`
          @keyframes spin_reverse {
            from {
              transform: rotate(360deg);
            }
            to {
              transform: rotate(0deg);
            }
          }
        `}</style>
      </section>
    </Fragment>
  );
};

export default HeroSection;