import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FaGithub } from "react-icons/fa";

export default function Hero() {
  const imageRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
      );
    }

    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current.querySelectorAll("span"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        },
      );
    }
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-64 h-64 sm:w-80 sm:h-80 md:w-[420px] md:h-[420px] mx-auto rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)]"
        >
          <img
            src="https://i.ibb.co/zhCC8vMd/portfolio-1.png"
            alt="Emon"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* RIGHT IMAGE */}
        <div className="space-y-8 text-center md:text-left">
          {/* Small Role Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-slate-500 dark:text-slate-400"
          >
            Frontend Developer
          </motion.p>

          {/* TITLE */}
          <div ref={titleRef}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="block text-slate-900 dark:text-white">
                Hi, I'm
              </span>

              <span className="block bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Emon
              </span>

              <span className="block text-slate-900 dark:text-white">
                crafting immersive
              </span>

              <span className="block text-slate-900 dark:text-white">
                digital experiences.
              </span>
            </h1>
          </div>

          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed"
          >
            I build high-performance web applications using React, GSAP, and
            modern animation systems — focused on clean UI, smooth interactions,
            and user experience.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start pt-4"
          >
            <a
              href="#projects"
              className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold shadow-lg hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base border border-slate-300 dark:border-slate-700 rounded-full font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Contact Me
            </a>

            <a
              href="https://github.com/nuruzzaman-emon"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base border border-slate-300 dark:border-slate-700 rounded-full flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <FaGithub />
              <span className="hidden sm:inline">GitHub</span>
              <span className="sm:hidden">GH</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Soft Glow */}
      <div className="absolute w-80 sm:w-[400px] md:w-[600px] h-80 sm:h-[400px] md:h-[600px] bg-primary/10 blur-[100px] sm:blur-[150px] rounded-full top-1/3 left-1/2 -translate-x-1/2 -z-0"></div>
    </section>
  );
}
