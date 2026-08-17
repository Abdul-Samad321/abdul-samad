import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import { useTheme } from "./Contexpage/ThemeCreate";

// 🎓 Education Data
const education = [
  {
    title: "Matriculation (Science)",
    institute: "Imam Din Tameer-e-Millat HS, Mian Channu",
    date: "2020 – 2022",
    desc: "Completed secondary education with a focus on science fundamentals.",
    icon: GraduationCap,
  },
  {
    title: "ICS (Computer Science)",
    institute: "Superior College, Mian Channu",
    date: "2022 – 2024",
    desc: "Built a strong foundation in mathematics, physics, and analytical problem-solving.",
    icon: GraduationCap,
  },
  {
    title: "BS Software Engineering",
    institute: "The Islamia University of Bahawalpur",
    date: "2024 – 2028",
    desc: "Focused on software engineering, full-stack development, and modern technologies.",
    icon: GraduationCap,
  },
];

// 💼 Experience Data
const experience = [
  {
    title: "Full Stack Developer",
    date: "2025 - Present",
    desc: "CodeLab (Pakistan) – MERN Stack, MEAN Stack, APIs, Scalable Web Apps, React Native",
    icon: Briefcase,
  },
  {
    title: "Frontend Developer",
    date: "2024 - 2025",
    desc: "AiForMax – React.js, Tailwind CSS, UI Development",
    icon: Briefcase,
  },
  {
    title: "Junior Web Developer",
    date: "2024",
    desc: "IT Company – Websites & Backend Integration",
    icon: Briefcase,
  },
];

// 🔹 Card Component
const Card = ({ item, index, isDark }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.25,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      className="relative pl-12 group"
    >
      {/* Icon */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: index * 0.2, type: "spring" }}
        className="absolute left-0 top-2 p-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
      >
        <div className={`${isDark ? "bg-[#0f172a]" : "bg-white"} p-2 rounded-full`}>
          <Icon className="text-cyan-500 w-5 h-5" />
        </div>
      </motion.div>

      {/* Card */}
      <div
        className={`rounded-2xl p-6 shadow-xl border transition-all duration-300 hover:-translate-y-2 ${
          isDark
            ? "bg-gradient-to-br from-white/10 to-white/5 border-white/10 hover:shadow-cyan-500/40 hover:border-cyan-400/50"
            : "bg-white border-gray-200 hover:shadow-lg hover:border-cyan-400/40"
        }`}
      >
        {/* Title */}
        <h3
          className={`text-xl font-semibold transition ${
            isDark
              ? "text-white group-hover:text-cyan-300"
              : "text-gray-800 group-hover:text-cyan-600"
          }`}
        >
          {item.title}
        </h3>

        {/* Institute */}
        {item.institute && (
          <p
            className={`text-sm mt-1 italic ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {item.institute}
          </p>
        )}

        {/* Date Badge */}
        <span
          className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full border ${
            isDark
              ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/30"
              : "bg-cyan-100 text-cyan-700 border-cyan-300"
          }`}
        >
          {item.date}
        </span>

        {/* Description */}
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
};

// 🔥 Main Component
export default function EducationExperience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-20 px-6 md:px-20 relative overflow-hidden ${
        isDark ? "bg-[#0f172a] text-white" : "bg-white text-[#0f172a]"
      }`}
    >
      {/* Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          My Academic{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Journey
          </span>
        </h2>

        <p
          className={`mt-4 max-w-2xl mx-auto text-lg
             ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          A structured path of learning, growth, and technical excellence shaping my career in Computer Science.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-16">
        {/* 🎓 Education */}
        <div className="relative">
          <h3 className="flex items-center gap-3 text-2xl font-semibold mb-10">
            <GraduationCap className="text-cyan-500" />
            Education
          </h3>

          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.2 }}
            className="absolute left-5 top-14 w-[3px] bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent"
          />

          <div className="space-y-12">
            {education.map((item, i) => (
              <Card key={item.title} item={item} index={i} isDark={isDark} />
            ))}
          </div>
        </div>

        {/* 💼 Experience */}
        <div className="relative">
          <h3 className="flex items-center gap-3 text-2xl font-semibold mb-10">
            <Briefcase className="text-cyan-500" />
            Experience
          </h3>

          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.2 }}
            className="absolute left-5 top-14 w-[3px] bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent"
          />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <Card key={item.title} item={item} index={i} isDark={isDark} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}