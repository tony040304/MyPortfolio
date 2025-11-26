import React, { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "react-scroll";
import NavBarAnimation from "./NavBarAnimation";
import { useLanguage } from "../../Hook/LanguageHook";
import setScroll from "../../Hook/setScroll";

const NavBarDroDown = () => {
  const [scrollY, setScrollY] = useState(0);
  const { lang } = useLanguage();
  const { handleScrollTo } = setScroll();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      key={open ? "open" : "closed"}
      initial={{ opacity: 0, y: 0, x: -25 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ x: -25, y: -25, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed top-full left-0 w-full bg-zinc-950 backdrop-blur-2xl rounded-br-lg flex flex-col items-start py-6"
    >
      <Link
        to=""
        onClick={() => handleScrollTo(0)}
        smooth
        duration={600}
        className="cursor-pointer text-xl font-bold p-2 pl-4"
      >
        {scrollY <= 399 ? (
          <NavBarAnimation
            title={lang === "es" ? "INICIO" : "HOME"}
            rounded="rounded-xl"
          />
        ) : (
          <span>{lang === "es" ? "INICIO" : "HOME"}</span>
        )}
      </Link>
      <Link
        to=""
        smooth
        onClick={() => handleScrollTo(400)}
        duration={600}
        className="cursor-pointer text-xl font-bold p-2 pl-4"
      >
        {scrollY >= 400 && scrollY <= 700 ? (
          <NavBarAnimation
            title={lang === "es" ? "SOBRE MI" : "ABOUT ME"}
            rounded="rounded-xl"
          />
        ) : (
          <span>{lang === "es" ? "SOBRE MI" : "ABOUT ME"}</span>
        )}
      </Link>
      <Link
        to="skills"
        smooth
        duration={600}
        className="cursor-pointer text-xl font-bold p-2 pl-4"
      >
        {scrollY >= 701 && scrollY <= 1700 ? (
          <NavBarAnimation
            title={lang === "es" ? "HABILIDADES" : "SKILLS"}
            rounded="rounded-xl"
          />
        ) : (
          <span>{lang === "es" ? "HABILIDADES" : "SKILLS"}</span>
        )}
      </Link>
      <Link
        to="Project"
        smooth
        duration={600}
        className="cursor-pointer text-xl font-bold p-2 pl-4"
      >
        {scrollY >= 1700 && scrollY <= 3500 ? (
          <NavBarAnimation
            title={lang === "es" ? "PROEYECTOS" : "PROJECTS"}
            rounded="rounded-xl"
          />
        ) : (
          <span>{lang === "es" ? "PROEYECTOS" : "PROJECTS"}</span>
        )}
      </Link>
      <Link
        to="degrees"
        smooth
        duration={600}
        className="cursor-pointer text-xl font-bold p-2 pl-4"
      >
        {scrollY >= 3500 ? (
          <NavBarAnimation
            title={lang === "es" ? "FORMACION" : "DEGREES"}
            rounded="rounded-xl"
          />
        ) : (
          <span>{lang === "es" ? "FORMACION" : "DEGREES"}</span>
        )}
      </Link>
    </motion.div>
  );
};

export default NavBarDroDown;
