import { useState } from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useDarkMode } from "../hooks/useDarkMode";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useDarkMode();

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 fixed top-0 w-full z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="text-xl font-bold tracking-tight cursor-pointer"
      >
        Emon<span className="text-primary">.</span>
      </motion.div>

      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <FiSun className="text-yellow-500" size={20} />
          ) : (
            <FiMoon className="text-slate-900" size={20} />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <span className="material-icons-outlined text-xl">menu</span>
        </motion.button>
      </div>

      {menuOpen && (
        <motion.div
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.3 }}
          className="absolute top-16 right-4 sm:right-6 lg:right-8 bg-white dark:bg-slate-900 rounded-lg shadow-lg p-4 min-w-[180px] sm:min-w-[200px]"
        >
          <ul className="space-y-3">
            <li>
              <motion.a
                whileHover={{ x: 5 }}
                href="#projects"
                className="block text-sm sm:text-base text-slate-900 dark:text-white hover:text-primary cursor-pointer"
              >
                Projects
              </motion.a>
            </li>
            <li>
              <motion.a
                whileHover={{ x: 5 }}
                href="#skills"
                className="block text-sm sm:text-base text-slate-900 dark:text-white hover:text-primary cursor-pointer"
              >
                Skills
              </motion.a>
            </li>
            <li>
              <motion.a
                whileHover={{ x: 5 }}
                href="#contact"
                className="block text-sm sm:text-base text-slate-900 dark:text-white hover:text-primary cursor-pointer"
              >
                Contact
              </motion.a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
