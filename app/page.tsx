"use client";

import { motion } from "framer-motion";

const skills = [
  "React", "Next.js", "Node.js", "Express.js", "MongoDB", "Firebase",
  "Supabase", "Python", "Java", "C++", "Tailwind CSS", "Git", "GitHub",
];

const projects = [
  {
    title: "ForgeReady-AI",
    desc: "AI-powered career readiness platform with resume analysis, GitHub analysis, project recommendations, and readiness score.",
    tech: "Next.js • Node.js • MongoDB • Gemini AI",
    github: "https://github.com/kavyakande/ForgeReady-AI",
    demo: "#",
  },
  {
    title: "ForgeReady-AI Backend",
    desc: "Backend API for ForgeReady AI with authentication, AI routes, MongoDB, and Gemini API integration.",
    tech: "Node.js • Express.js • MongoDB • Gemini AI",
    github: "https://github.com/kavyakande/ForgeReady-AI-Backend",
    demo: "#",
  },
  {
    title: "Learning Dashboard",
    desc: "A modern dashboard to track courses, progress, and learning goals using Next.js and Supabase.",
    tech: "Next.js • Supabase • Tailwind CSS",
    github: "https://github.com/kavyakande/learning-dashboard1",
    demo: "https://learning-dashboard1-sand.vercel.app",
  },
  {
    title: "Mini Freelancing Website",
    desc: "A freelancing platform where clients can post jobs and freelancers can apply, with authentication and job management.",
    tech: "Flask • SQLite • HTML • CSS • Bootstrap",
    github: "https://github.com/kavyakande/minifreelancing",
    demo: "#",
  },
  {
    title: "Social App",
    desc: "A MERN stack social media application with authentication, post creation, image upload, likes, and user interactions.",
    tech: "React • Node.js • Express • MongoDB • Multer",
    github: "https://github.com/kavyakande/social-app",
    demo: "https://social-app-six-chi.vercel.app/",
  },
  {
    title: "GeoStack Smart City",
    desc: "Flutter and Firebase based civic complaint app with GPS, photo upload, status tracking, and admin dashboard.",
    tech: "Flutter • Firebase • Google Maps",
    github: "https://github.com/kavyakande/Geostack",
    demo: "#",
  },
  {
    title: "PrimeTrade Task Manager",
    desc: "MERN stack task manager with authentication, JWT, task CRUD operations, and protected routes.",
    tech: "React • Node.js • Express • MongoDB",
    github: "https://github.com/kavyakande/primetrade-api",
    demo: "#",
  },
];

const education = [
  {
    degree: "B.Tech Computer Science Engineering",
    institution: "Bhoj Reddy Engineering College for Women, Hyderabad",
    score: "CGPA: 7.66",
  },
  {
    degree: "Intermediate",
    institution: "Narayana Junior College",
    score: "97.2%",
  },
  {
    degree: "SSC",
    institution: "TRR High School",
    score: "100%",
  },
];

const sectionAnimation = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const stars = Array.from({ length: 180 }, (_, i) => ({
  id: i,
  top: `${(i * 37) % 100}%`,
  left: `${(i * 53) % 100}%`,
  size: `${((i * 7) % 3) + 1}px`,
  delay: (i % 5) * 0.4,
}));

export default function Home() {
  return (
    <main className="min-h-screen text-white relative overflow-hidden bg-[#0a050f] scroll-smooth">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.15),transparent_60%)]" />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_70%,rgba(124,58,237,0.12),transparent_60%)]" />

      <div className="fixed inset-0 pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute bg-white rounded-full"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.4, 0.85, 0.4] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </div>

      <nav className="fixed top-0 left-0 w-full px-8 py-6 flex justify-between items-center bg-[#0a050f]/95 backdrop-blur-2xl z-50 border-b border-[#7c3aed]/30">
        <h1 className="text-3xl font-bold tracking-tighter text-white">
          Kavya<span className="text-[#a855f7]">.</span>
        </h1>

        <div className="hidden md:flex gap-10 text-sm uppercase tracking-widest text-gray-400">
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#a855f7] transition"
              >
                {item}
              </a>
            )
          )}
        </div>
      </nav>

      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 pt-20 relative z-10"
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-light text-gray-400 mb-6"
          >
            Hi There! 👋
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-none"
          >
            I&apos;M{" "}
            <span className="bg-gradient-to-r from-[#e0bbff] via-[#a855f7] to-[#7c3aed] bg-clip-text text-transparent">
              KAVYA KANDE
            </span>
          </motion.h1>

          <motion.p className="mt-8 text-3xl text-[#a855f7] font-medium">
            B.Tech CSE Student
          </motion.p>

          <motion.p className="mt-3 text-xl text-gray-400">
            Bhoj Reddy Engineering College for Women
          </motion.p>

          <motion.div className="mt-14 flex justify-center gap-6 flex-wrap relative z-20">
            <a
              href="#projects"
              className="px-10 py-4 rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#7c3aed] hover:brightness-110 text-white font-semibold text-lg transition shadow-lg"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-10 py-4 rounded-2xl border-2 border-[#a855f7] hover:bg-[#a855f7]/10 transition text-lg font-semibold"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </section>

      <motion.section
        id="about"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-28 px-6 max-w-5xl mx-auto relative z-10"
      >
        <h2 className="text-5xl font-bold text-center mb-10 text-[#a855f7]">
          About Me
        </h2>

        <div className="p-12 rounded-3xl bg-[#110a1a] border border-[#a855f7]/30 backdrop-blur-xl">
          <p className="text-lg text-gray-300 leading-relaxed">
            I&apos;m Kavya Kande, a passionate Computer Science Engineering
            student at Bhoj Reddy Engineering College for Women, Hyderabad. I
            specialize in full-stack development and AI-powered applications.
          </p>
        </div>
      </motion.section>

      <motion.section
        id="skills"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-28 px-6 max-w-5xl mx-auto relative z-10"
      >
        <h2 className="text-5xl font-bold text-center mb-12 text-[#a855f7]">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.08, borderColor: "#a855f7" }}
              transition={{ delay: i * 0.03 }}
              className="px-8 py-4 rounded-2xl bg-[#110a1a] border border-[#a855f7]/30 hover:bg-[#1a0f24] text-lg transition-all"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.section>

      <section id="projects" className="py-28 px-6 max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-4 text-[#a855f7]"
        >
          My Recent Works
        </motion.h2>

        <p className="text-center text-gray-400 mb-16">
          Here are a few projects I&apos;ve worked on recently.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group p-9 rounded-3xl bg-[#110a1a] border border-[#a855f7]/30 hover:border-[#a855f7] transition-all duration-500 relative z-10"
            >
              <h3 className="text-2xl font-semibold group-hover:text-[#a855f7] transition-colors">
                {project.title}
              </h3>

              <p className="mt-5 text-gray-400 leading-relaxed">
                {project.desc}
              </p>

              <p className="mt-6 text-sm text-[#c4b5fd]">{project.tech}</p>

              <div className="mt-8 flex gap-4 relative z-20">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 text-center rounded-2xl border border-[#a855f7]/40 hover:bg-white/5 transition cursor-pointer"
                >
                  GitHub
                </a>

                {project.demo !== "#" ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 text-center rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#7c3aed] text-white font-medium transition cursor-pointer"
                  >
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex-1 py-3.5 text-center rounded-2xl bg-gray-700/40 text-gray-500 cursor-not-allowed"
                  >
                    Demo Soon
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        id="education"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-28 px-6 max-w-5xl mx-auto relative z-10"
      >
        <h2 className="text-5xl font-bold text-center mb-12 text-[#a855f7]">
          Education
        </h2>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-9 rounded-3xl bg-[#110a1a] border border-[#a855f7]/30 hover:border-[#a855f7] transition-all"
            >
              <h3 className="text-2xl font-semibold">{edu.degree}</h3>
              <p className="text-gray-400 mt-3">{edu.institution}</p>
              <p className="text-[#a855f7] mt-4 font-medium text-xl">
                {edu.score}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="contact"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-28 px-6 max-w-5xl mx-auto text-center relative z-10"
      >
        <h2 className="text-5xl font-bold mb-8 text-[#a855f7]">
          Let&apos;s Connect
        </h2>

        <p className="text-2xl text-gray-300">kande.kavya23@gmail.com</p>
        <p className="text-gray-500 mt-2">Hyderabad, Telangana</p>
      </motion.section>

      <footer className="py-12 text-center text-gray-500 border-t border-[#a855f7]/20 relative z-10">
        © 2026 Kavya Kande • All Rights Reserved
      </footer>
    </main>
  );
}