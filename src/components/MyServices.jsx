import React from "react";
import { useTheme } from "./Contexpage/ThemeCreate";

const services = [
  {
    title: "Full Stack Engineering",
    description:
      "Building scalable, high-performance applications with clean architecture, secure backend systems, and seamless frontend experiences.",
    skills: ["React", "Next.js", "Node.js", "MongoDB"],
    featured: true,
  },
  {
    title: "Frontend Engineering",
    description:
      "Creating responsive, visually polished interfaces with smooth user interactions and modern UI systems.",
    skills: ["React", "Tailwind"],
  },
  {
    title: "Backend & APIs",
    description:
      "Developing secure APIs, authentication systems, and scalable backend services.",
    skills: ["Node.js", "Express", "JWT", "REST"],
  },
  {
    title: "System Architecture",
    description:
      "Designing efficient, scalable systems with performance and maintainability at the core.",
    skills: ["Microservices", "DB Design", "Caching"],
  },
  {
    title: "Performance Optimization",
    description:
      "Optimizing speed, reducing load times, and ensuring smooth performance across all devices.",
    skills: ["Code Split", "Lazy Load", "Optimization"],
  },
  {
    title: "Deployment & DevOps",
    description:
      "Managing deployments, CI/CD pipelines, and cloud infrastructure with reliability.",
    skills: ["AWS", "Docker", "Vercel"],
  },
];

const Services = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-20 px-6 transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617] text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          My Expertise
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl p-6 transition-all duration-500 
              ${
                isDark
                  ? "bg-white/5 border border-white/10 backdrop-blur-xl"
                  : "bg-white border border-gray-200 shadow-md"
              }
              hover:-translate-y-3 hover:scale-[1.03] 
              hover:border-blue-500
              hover:shadow-[0_25px_50px_rgba(59,130,246,0.25)]
              ${
                service.featured
                  ? "border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.3)]"
                  : ""
              }
              `}
            >
              {/* Glow */}
              {isDark && (
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 via-cyan-400/20 to-blue-500/20 blur-xl"></div>
              )}

              {/* Badge */}
              {service.featured && (
                <span className="absolute top-4 right-4 text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full">
                  Full Stack
                </span>
              )}

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 mb-4 text-xl">
                ⚡
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-500 transition">
                {service.title}
              </h3>

              {/* Description */}
              <p
                className={`text-sm mb-5 leading-relaxed ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {service.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {service.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`text-xs px-3 py-1 rounded-full transition
                    ${
                      isDark
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500/20"
                        : "bg-blue-100 text-blue-600 border border-blue-200"
                    }
                    `}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;