import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Link } from "react-scroll";
import NavBarAnimation from "./NavBarAnimation";
import { useLanguage } from "../../Hook/LanguageHook";
import setScroll from "../../Hook/setScroll";

const getScrollSection = (scrollY) => {
  if (scrollY <= 399) return 0;
  if (scrollY <= 700) return 1;
  if (scrollY <= 1700) return 2;
  if (scrollY <= 3500) return 3;
  return 4;
};

const NavBarDroDown = () => {
  const [scrollSection, setScrollSection] = useState(() =>
    getScrollSection(window.scrollY)
  );
  const scrollSectionRef = useRef(scrollSection);
  const { lang } = useLanguage();
  const { handleScrollTo } = setScroll();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextSection = getScrollSection(latest);
    if (scrollSectionRef.current !== nextSection) {
      scrollSectionRef.current = nextSection;
      setScrollSection(nextSection);
    }
  });

  return (
    <motion.div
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
        {scrollSection === 0 ? (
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
        {scrollSection === 1 ? (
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
        {scrollSection === 2 ? (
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
        {scrollSection === 3 ? (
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
        {scrollSection === 4 ? (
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
