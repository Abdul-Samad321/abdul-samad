import React, { useEffect } from "react";
import {
  FaUser,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaAngleRight,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "./Contexpage/ThemeCreate";

const socialLinks = [
  {
    icon: <FaGithub />,
    href: "https://github.com/Abdul-Samad321",
    label: "GitHub",
    color: "hover:text-gray-400",
  },
  {
    icon: <FaLinkedin />,
    href: "https://www.linkedin.com/in/abdul-samad-93b36636a/",
    label: "LinkedIn",
    color: "hover:text-blue-500",
  },
  {
    icon: <FaEnvelope />,
    href: "abdualsamad956@gmail.com",
    label: "Email",
    color: "hover:text-[#38bdf8]",
  },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#resume" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
];

const customerService = [
  { name: "Customer Service", href: "" },
  { name: "FAQs", href: "" },
  { name: "Privacy Policy", href: "" },
  { name: "Terms & Conditions", href: "" },
];

export default function Footer() {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Theme styles
  const footerBg = isDark
    ? "bg-gray-900 text-white"
    : "bg-white text-gray-900";

  const subText = isDark ? "text-gray-400" : "text-gray-600";
  const borderColor = isDark ? "border-gray-700" : "border-gray-300";

  return (
    <footer className={`relative overflow-hidden ${footerBg}`}>
      {/* Floating Background Circles */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-[#38bdf8] opacity-10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-[#0ea5e9] opacity-10 rounded-full blur-3xl animate-float-delay"></div>

      {/* Top Section */}
      <div className={`relative z-10 ${footerBg}`}>
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-4 sm:grid-cols-2 px-6 py-10 gap-10">
          
          {/* About Me */}
          <div data-aos="fade-up">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <FaUser className="mr-3 text-[#38bdf8]" />
              About Me
            </h3>
            <p className={`${subText} leading-relaxed text-lg`}>
              Passionate developer building modern web apps. Focused on clean
              code, responsive design, and seamless user experience.
            </p>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li
                  key={index}
                  className={`transition-transform duration-300 hover:translate-x-2 flex items-center ${subText} hover:text-[#38bdf8]`}
                >
                  <FaAngleRight className="mr-2" />
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div data-aos="fade-up" data-aos-delay="150">
            <h3 className="text-2xl font-bold mb-4">Customer Service</h3>
            <ul className="space-y-3">
              {customerService.map((link, index) => (
                <li
                  key={index}
                  className={`transition-transform duration-300 hover:translate-x-2 flex items-center ${subText} hover:text-[#38bdf8]`}
                >
                  <FaAngleRight className="mr-2" />
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-2xl font-bold mb-4">Connect With Me</h3>

            <div className="flex space-x-6 mb-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${social.color} transition-all duration-300 text-2xl`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className={subText}>Follow me for updates!</p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className={`pt-2 pb-6 relative z-10 ${footerBg}`}>
        <div
          className={`flex flex-col items-center max-w-screen-xl mx-auto border-t ${borderColor} pt-5 text-sm`}
        >
          <p className={subText}>
            Made with ❤️ by{" "}
            <span className="font-bold">Abdul Samad</span> ©{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Floating Animations */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes float-delay {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-25px) translateX(15px);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float-delay 10s ease-in-out infinite 2s;
        }
      `}</style>
    </footer>
  );
}