"use client";

import { useEffect, useState } from "react";

const sections = ["home", "about", "skills", "projects", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (!element) return;

        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;

        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActive(section);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-black border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO / NAME */}
        <h1 className="text-xl font-bold text-white">
          Ravi Rana
        </h1>

        {/* MENU */}
        <ul className="flex space-x-6 text-sm">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className={`capitalize transition-all duration-300 ${
                  active === section
                    ? "text-blue-500 font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {section}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}
