import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  FaReact,
  FaNode,
  FaGit,
  FaGithub,
  FaFigma,
  FaVial,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiVisualstudiocode,
  SiDaisyui,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const skillsRef = useRef(null);

  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React", icon: FaReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "Daisyui", icon: SiDaisyui},        
        { name: "Framer Motion", icon: null },        

        { name: "GSAP", icon: null },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", icon: FaNode },
        { name: "Express", icon: SiExpress },
        { name: "MongoDB", icon: SiMongodb },
        { name: "Firebase", icon: SiFirebase },
      ],
    },
    {
      category: "Tools & More",
      skills: [
        { name: "Git", icon: FaGit },
        { name: "GitHub", icon: FaGithub },
        { name: "VS Code", icon: SiVisualstudiocode },
        { name: "Figma", icon: FaFigma },
        
      ],
    },
  ];

  useEffect(() => {
    if (skillsRef.current) {
      const skillCards = skillsRef.current.querySelectorAll(".skill-category");

      skillCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.8, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Skills & Expertise
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          I've worked with a wide range of technologies throughout my career to
          build robust and scalable web applications.
        </p>
      </motion.div>

      <motion.div
        ref={skillsRef}
        className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            className="skill-category rounded-xl bg-white dark:bg-slate-900 p-6 sm:p-8 border border-slate-200 dark:border-slate-800"
            whileHover={{
              y: -8,
              boxShadow: "0 20px 40px rgba(109, 40, 217, 0.15)",
            }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-6 text-slate-900 dark:text-white">
              {category.category}
            </h3>
            <motion.ul
              className="space-y-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {category.skills.map((skill, sidx) => {
                const IconComponent = skill.icon;
                return (
                  <motion.li
                    key={sidx}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: sidx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {IconComponent ? (
                      <IconComponent className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <motion.div
                        className="w-2 h-2 bg-primary rounded-full"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: sidx * 0.1 }}
                      />
                    )}
                    <span className="text-slate-700 dark:text-slate-300">
                      {skill.name}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
