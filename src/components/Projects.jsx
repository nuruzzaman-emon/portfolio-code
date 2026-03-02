import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const projectsRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Book Nest",
      description:
        "Book Nest is a digital reading platform crafted to deliver fast, intuitive, and engaging book exploration.",
      tags: ["React", "Tailwind", "Stripe", "Node.js", "mongodb", "express","sweetalert2","daisyui"],
      image: "https://i.ibb.co/jvsp3tpq/mock1-1.png",
      link: "https://book-courier-c3864.web.app/",
    },
    {
      id: 2,
      title: "Krish Link",
      description:
        "Krish Link is a high-performance digital platform delivering fast, responsive, and engaging web experiences.",
      tags: ["React", "Firebase", "Node.js","Stripe","daisyui", "Mongodb", "express"],
      image:
        "https://i.ibb.co/6R853k8s/Gemini-Generated-Image-o528iyo528iyo528-1.png",
      link: "https://krish-link.web.app/",
    },
    {
      id: 3,
      title: "GreenNest",
      description:
        "GreenNest provides a fast, engaging, and intuitive digital experience for exploring and managing eco-conscious products online.",
      tags: ["React", "Firebase", "API", "Tailwind","daisyui", "Mongodb", "express"],
      image:
        "https://i.ibb.co/QvH1CkMH/Gemini-Generated-Image-dv1nc3dv1nc3dv1n-1.png",
      link: "https://greenest-plant-authentication.web.app/",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "Animated portfolio website with smooth scrolling and modern design",
      tags: ["React", "Framer Motion", "GSAP", "Lenis"],
      image:
        "https://i.ibb.co/3msxTrRv/porto.jpg",
      link: "#",
    },
  ];

  useEffect(() => {
    if (projectsRef.current) {
      const projectItems =
        projectsRef.current.querySelectorAll(".project-card");

      projectItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Featured Projects
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          Here are some of my recent projects that showcase my skills and
          experience in web development.
        </p>
      </motion.div>

      <motion.div
        ref={projectsRef}
        className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card group rounded-xl bg-white dark:bg-slate-900 p-5 sm:p-6 border border-slate-200 dark:border-slate-800 transition-all duration-300"
            whileHover={{
              y: -5,
              boxShadow: "0 20px 40px rgba(109, 40, 217, 0.15)",
            }}
          >
            <motion.div className="mb-4">
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-slate-900 dark:text-white">
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4">
                {project.description}
              </p>

              {/* Eye-catching Image */}
              <div className="relative overflow-hidden rounded-xl mb-5 group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 lg:h-96 object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Label */}
                <span className="absolute bottom-3 left-3 text-white text-xs font-semibold bg-primary px-3 py-1 rounded-full shadow-lg">
                  Live Preview
                </span>
              </div>
            </motion.div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag, index) => (
                <motion.span
                  key={index}
                  className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                  whileHover={{ scale: 1.1 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all"
              whileHover={{ x: 5 }}
            >
              View Project →
            </motion.a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
