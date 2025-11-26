import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";
import { useLanguage } from "../../Hook/LanguageHook";
import LanguageSwitch from "./LanguageSwitch";
import setScroll from "../../Hook/setScroll";
import NavBarAnimation from "./NavBarAnimation";
import { filter, mask } from "framer-motion/client";
import NavBarDroDown from "./NavBarDroDown";

const NavBarPhone = () => {
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();

  const toggleMenu = () => setOpen(!open);

  return (
    <div>
      <nav className="fixed z-50 w-full bg-zinc-950/70 backdrop-blur-2xl text-white shadow-md px-4 py-3 flex items-center justify-between">
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 w-full bg-neon border-2 border-neon rounded-4xl"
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
        {open && <NavBarDroDown />}
      </nav>
    </div>
  );
};

export default NavBarPhone;
