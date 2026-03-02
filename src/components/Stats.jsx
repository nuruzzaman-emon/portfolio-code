import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const statsRef = useRef(null);

  useEffect(() => {
    if (statsRef.current) {
      const statItems = statsRef.current.querySelectorAll(".stat-item");

      statItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    }
  }, []);

  const stats = [
    { number: "5+", label: "Years Exp." },
    { number: "40+", label: "Projects" },
    { number: "12", label: "Awards" },
  ];

  return (
    <motion.div
      ref={statsRef}
      className="mt-12 grid grid-cols-3 gap-4 w-full border-t border-slate-100 dark:border-slate-800 pt-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="stat-item text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-2xl font-bold text-primary">{stat.number}</div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
