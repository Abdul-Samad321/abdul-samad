import { useState, useEffect } from "react";
import { IoMdMenu } from "react-icons/io";
import Logo from "../Images/AS.png";
import { IoCloseSharp } from "react-icons/io5";
import { FiSun, FiMoon } from "react-icons/fi";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./Contexpage/ThemeCreate";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" }, // ✅ FIXED (removed space)
    { name: "Skills", href: "#skills" },
    { name: "Resume", href: "#resume" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
  ];

  const textColor = theme === "dark" ? "text-[#e2e8f0]" : "text-gray-800";
  const navText = theme === "dark" ? "text-white" : "text-black";

  return (
    <motion.nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        theme === "dark"
          ? scrolled
            ? "bg-[#0f172a]/95 backdrop-blur-md py-2 shadow-xl"
            : "bg-[#0f172a]/90 backdrop-blur-sm py-4"
          : scrolled
          ? "bg-white/90 backdrop-blur-md py-2 shadow-xl"
          : "bg-white/80 backdrop-blur-sm py-4"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-6 md:px-12">

        {/* LOGO */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => (window.location.href = "#home")}
        >
          <img src={Logo} alt="logo" className="h-12 w-auto mr-3" />
          <span className={`${navText} font-bold text-xl hidden sm:block`}>
            Abdul Samad
          </span>
        </div>

        {/* NAV ITEMS (DESKTOP) */}
        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex items-center gap-10">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={item.href}
                  className={`${textColor} text-lg font-medium relative group`}
                >
                  {item.name}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="hidden lg:flex items-center gap-4">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-2xl text-cyan-400"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          {/* Contact */}
          <a
            href="#contact"
            className="px-5 py-2 border-2 border-cyan-400 rounded-full text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-white transition"
          >
            Contact
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={toggleMenu}
          className={`lg:hidden ${navText}`}
        >
          {isMenuOpen ? (
            <IoCloseSharp className="text-3xl text-cyan-400" />
          ) : (
            <IoMdMenu className="text-3xl" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-[#0f172a] text-white"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="px-6 py-4 flex flex-col gap-5">
              {[...navItems, { name: "Contact", href: "#contact" }].map(
                (item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="text-lg"
                    >
                      {item.name}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;