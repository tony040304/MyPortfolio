import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";
import { useLanguage } from "../../Hook/LanguageHook";
import LanguageSwitch from "./LanguageSwitch";
import setScroll from "../../Hook/setScroll";

const NavBarPhone = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("welcome");
  const [scrollY, setScrollY] = useState(0);
  const { lang } = useLanguage();
  const { handleScrollTo } = setScroll();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();

  const menuVariants = {
    closed: { opacity: 0, y: -20, transition: { duration: 0.3 } },
    open: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="fixed z-50 w-full bg-black/70 backdrop-blur-md text-white shadow-md px-4 py-3 flex items-center justify-between">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 w-full bg-neon  border-2 border-neon rounded-4xl"
      />

      <motion.button
        onClick={toggleMenu}
        className=" focus:outline-none"
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle menu"
      >
        <motion.div
          key={open ? "close" : "menu"}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </motion.div>
      </motion.button>
      <LanguageSwitch />

      {/* Menú desplegable */}
      <motion.div
        initial="closed"
        animate={open ? "open" : "closed"}
        variants={menuVariants}
        className={`absolute top-full left-0 w-full bg-black/70 backdrop-blur-md shadow-lg rounded-b-2xl flex flex-col items-center overflow-hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <Link
          to=""
          onClick={() => handleScrollTo(0)}
          smooth
          duration={600}
          className="cursor-pointer p-2"
        >
          {lang === "es" ? "Inicio" : "Home"}
        </Link>
        <Link
          to=""
          smooth
          onClick={() => handleScrollTo(400)}
          duration={600}
          className="cursor-pointer p-2"
        >
          {lang === "es" ? "Sobre mi" : "About Me"}
        </Link>
        <Link to="skills" smooth duration={600} className="cursor-pointer p-2">
          {lang === "es" ? "Habilidades" : "Skills"}
        </Link>
        <Link to="Project" smooth duration={600} className="cursor-pointer p-2">
          {lang === "es" ? "Proyectos" : "Projects"}
        </Link>
        <Link to="degrees" smooth duration={600} className="cursor-pointer p-2">
          {lang === "es" ? "Formación" : "Degrees"}
        </Link>
      </motion.div>
    </nav>
  );
};

export default NavBarPhone;
