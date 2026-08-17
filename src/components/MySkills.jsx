"use client";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "./Contexpage/ThemeCreate";

import {
  FaCss3Alt,
  FaJs,
  FaHtml5,
  FaReact,
  FaBrain,
  FaClock,
  FaUsers,
  FaLanguage,
  FaGraduationCap,
  FaUniversity,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

import AOS from "aos";
import "aos/dist/aos.css";

const AboutSkillsSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [activeTab, setActiveTab] = useState("tech");
  const [skillsVisible, setSkillsVisible] = useState({});
  const observerRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const skillId = entry.target.getAttribute("data-skill");
          if (skillId) {
            setSkillsVisible((prev) => ({ ...prev, [skillId]: true }));
          }
        }
      });
    });

    observerRef.current = observer;

    const elements = document.querySelectorAll("[data-skill]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeTab]);

  const techSkills = [
    { name: "HTML5", icon: FaHtml5, level: 99 },
    { name: "CSS3", icon: FaCss3Alt, level: 99 },
    { name: "JavaScript", icon: FaJs, level: 98 },
    { name: "React & Redux", icon: FaReact, level: 97 },
  ];

  const frameworkSkills = [
    { name: "Next.js", icon: SiNextdotjs, level: 95 },
    { name: "Tailwind CSS", icon: SiTailwindcss, level: 100 },
    { name: "Node & Express", icon: SiExpress, level: 92 },
    { name: "MongoDB & SQL", icon: SiMongodb, level: 90 },
  ];

  const softSkills = [
    { name: "Problem Solving", icon: FaBrain, level: 95 },
    { name: "Communication", icon: FaLanguage, level: 90 },
    { name: "Time Management", icon: FaClock, level: 96 },
    { name: "Leadership", icon: FaUsers, level: 93 },
  ];

  const educationData = [
    {
      degree: "Matriculation",
      institution: "Imam Din Tameer-e-Millat HS, Mian Channu",
      year: "2020 - 2022",
      icon: FaGraduationCap,
    },
    {
      degree: "ICS (Computer Science)",
      institution: "Superior College, Mian Channu",
      year: "2022 - 2024",
      icon: FaUniversity,
    },
    {
      degree: "Bachelor's Degree",
      institution: "The Islamia University of Bahawalpur",
      year: "2024 - 2028",
      icon: FaReact,
    },
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSkillsVisible({});
  };

  const renderTabContent = () => {
    // TECH TAB
    if (activeTab === "tech") {
      return (
        <div
          className={`grid md:grid-cols-2 gap-10 p-6 rounded-xl transition-colors duration-300 ${
            isDark ? "bg-[#0f172a] text-white" : "bg-white text-gray-900"
          }`}
        >
          {/* Development */}
          <div>
            <h3 className="text-xl font-bold mb-4">Development</h3>
            {techSkills.map((skill, i) => (
              <div key={i} className="mb-5">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <skill.icon className="text-[#38bdf8]" />
                    <span>{skill.name}</span>
                  </div>
                  <span>{skill.level}%</span>
                </div>

                <div
                  className={`h-2 rounded ${
                    isDark ? "bg-gray-700" : "bg-gray-300"
                  }`}
                >
                  <div
                    data-skill={skill.name}
                    className="h-2 bg-[#38bdf8] rounded transition-all duration-1000"
                    style={{
                      width: skillsVisible[skill.name]
                        ? `${skill.level}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Frameworks */}
          <div>
            <h3 className="text-xl font-bold mb-4">Frameworks</h3>
            {frameworkSkills.map((skill, i) => (
              <div key={i} className="mb-5">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <skill.icon className="text-[#38bdf8]" />
                    <span>{skill.name}</span>
                  </div>
                  <span>{skill.level}%</span>
                </div>

                <div
                  className={`h-2 rounded ${
                    isDark ? "bg-gray-700" : "bg-gray-300"
                  }`}
                >
                  <div
                    data-skill={skill.name}
                    className="h-2 bg-[#38bdf8] rounded transition-all duration-1000"
                    style={{
                      width: skillsVisible[skill.name]
                        ? `${skill.level}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // SOFT SKILLS
    if (activeTab === "soft") {
      return (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {softSkills.map((skill, i) => (
            <div
              key={i}
              data-skill={skill.name}
              className={`flex flex-col items-center p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 ${
                isDark
                  ? "bg-[#1e293b] text-white shadow-lg"
                  : "bg-white text-black shadow-md"
              }`}
            >
              <div className="relative w-28 h-28">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r={40}
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r={40}
                    stroke="#38bdf8"
                    strokeWidth="8"
                    fill="transparent"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={
                      skillsVisible[skill.name]
                        ? 2 * Math.PI * 40 * (1 - skill.level / 100)
                        : 2 * Math.PI * 40
                    }
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center font-bold">
                  {skill.level}%
                </div>
              </div>

              <div className="mt-4 text-center">
                <skill.icon className="text-2xl text-[#38bdf8] mx-auto mb-2" />
                <h4 className="font-bold">{skill.name}</h4>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // EDUCATION
    return (
      <div className="grid md:grid-cols-3 gap-4">
        {educationData.map((edu, i) => (
          <div
            key={i}
            className={`p-4 rounded-lg border transition duration-300 ${
              isDark
                ? "bg-[#1e293b] border-gray-700 text-white"
                : "bg-white border-gray-200 text-black"
            }`}
          >
            <div className="w-10 h-10 flex items-center justify-center bg-[#38bdf8]/20 rounded-md mb-3">
              <edu.icon className="text-[#38bdf8]" />
            </div>

            <h4 className="font-semibold text-sm">{edu.degree}</h4>
            <p className="text-xs mt-1 opacity-70">{edu.institution}</p>

            <span className="inline-block mt-3 text-[11px] bg-[#38bdf8]/20 px-2 py-1 rounded">
              {edu.year}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      className={`py-12 transition-colors duration-300 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 tracking-wide">
          My Skills & <span className="text-[#38bdf8]">Journey</span>
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          {["tech", "soft", "education"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-5 py-2 rounded-full transition ${
                activeTab === tab
                  ? "bg-[#38bdf8] text-black"
                  : isDark
                  ? "bg-gray-700 text-white hover:bg-[#38bdf8] hover:text-black"
                  : "bg-gray-300 text-black hover:bg-[#38bdf8] hover:text-black"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {renderTabContent()}
      </div>
    </section>
  );
};

export default AboutSkillsSection;