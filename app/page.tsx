"use client";

import Navbar from "./components/Navbar";
import SocialButtons from "./components/SocialButtons";
import Image from "next/image";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center pt-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
              Hi, I’m <span className="text-blue-500">Ravi Shankar Rana</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8">
              <Typewriter
                words={[
                  "BSc IT Student",
                  "Aspiring Software Engineer",
                  "Java Developer",
                ]}
                loop={0}
                cursor
              />
            </p>

            <div className="flex gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-6 py-3 border border-gray-600 rounded-xl hover:border-blue-500 transition"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg">
              <Image
                src="/profile.jpg"
                alt="Ravi Shankar Rana"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

        </div>
        
      </main>

      {/* ================= ABOUT ================= */}
      <section id="about" className="bg-black text-white py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6 text-blue-500">About Me</h2>

          <p className="text-lg text-gray-400 leading-relaxed mb-6">
            I am a third-year BSc IT student with a strong interest in software
            development and modern web technologies.
          </p>

          <p className="text-lg text-gray-400 leading-relaxed">
            Currently, I am enhancing my skills in Java, Data Structures,
            and full-stack development while preparing for internships and placement opportunities.
          </p>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="bg-black text-white py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-blue-500 mb-12">Skills</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Programming", items: ["Java", "DSA", "C#", "JavaScript"] },
              { title: "Web", items: ["HTML", "CSS", "React", "Next.js"] },
              { title: "Tools", items: ["Git", "GitHub", "VS Code" ,"intellij IDEA"] },
              { title: "Backend", items: ["Spring Boot", "REST APIs", "MySQL"] },
            ].map((s) => (
              <div
                key={s.title}
                className="p-6 border border-gray-800 rounded-xl hover:border-blue-500 transition"
              >
                <h3 className="font-semibold mb-3">{s.title}</h3>
                <ul className="text-gray-400 space-y-1">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="bg-black text-white py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-blue-500">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Bank Management System With Virtual ATM",
                desc: "Backend system to manage Bank and records.",
                tech: ["Java(swing)", "MySQL"],
              },
              {
                title: "Portfolio Website",
                desc: "Personal portfolio built with Next.js.",
                tech: ["Next.js", "React", "Tailwind"],
              },
              {
                title: "REST API Practice",
                desc: "CRUD API practice project.",
                tech: ["Node.js", "Express", "MySQL"],
              },
              {
                title: "Student Registration Form",
                desc :"For Search Student With AI Chat box ",
                tech:["HTML","CSS","JavaScript"],
              }
            ].map((p) => (
              <div
                key={p.title}
                className="p-6 border border-gray-700 rounded-2xl hover:border-blue-500 transition"
              >
                <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
                <p className="text-gray-400 mb-4">{p.desc}</p>
                <ul className="text-sm text-gray-300 space-y-1">
                  {p.tech.map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="bg-black text-white py-24 border-t border-gray-800">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-blue-500 mb-10 text-center">
            Contact Me
          </h2>

          <form className="space-y-6">
            <input className="w-full p-4 bg-gray-900 rounded-xl" placeholder="Your Name" />
            <input className="w-full p-4 bg-gray-900 rounded-xl" placeholder="Your Email" />
            <textarea rows={5} className="w-full p-4 bg-gray-900 rounded-xl" placeholder="Message" />
            <button className="w-full bg-blue-600 py-4 rounded-xl hover:bg-blue-700 transition">
              Send
            </button>
          </form>
        </div>
      </section>

      {/* FLOATING SOCIAL BUTTONS */}
      <SocialButtons />
    </>
  );
}
