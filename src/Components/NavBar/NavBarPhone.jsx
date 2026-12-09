import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import LanguageSwitch from "./LanguageSwitch";
import NavBarDroDown from "./NavBarDroDown";

const NavBarPhone = () => {
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const toggleMenu = () => setOpen(!open);

  return (
    <div>
      <nav className="fixed z-50 w-full bg-zinc-950/70 backdrop-blur-2xl text-white shadow-md px-4 py-3 flex items-center justify-between">
        <motion.div
          style={{ scaleX: smoothScrollProgress }}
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
