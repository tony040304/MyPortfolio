import { Link } from "react-scroll";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";
import NavBarAnimation from "./NavBarAnimation";
import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../../Hook/LanguageHook";
import setScroll from "../../Hook/setScroll";

const getScrollSection = (scrollY) => {
  if (scrollY <= 399) return 0;
  if (scrollY <= 999) return 1;
  if (scrollY <= 1899) return 2;
  if (scrollY <= 2435) return 3;
  return 4;
};

export default function NavBar() {
  const [scrollSection, setScrollSection] = useState(() =>
    getScrollSection(window.scrollY)
  );
  const scrollSectionRef = useRef(scrollSection);
  const { lang } = useLanguage();
  const { handleScrollTo } = setScroll();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextSection = getScrollSection(latest);
    if (scrollSectionRef.current !== nextSection) {
      scrollSectionRef.current = nextSection;
      setScrollSection(nextSection);
    }
  });

  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md text-white z-50 p-6 flex gap-4 md:gap-6 justify-center font-semibold text-sm xl:text-base">
      <motion.div
        style={{ scaleX: smoothScrollProgress }}
        className="fixed top-0 left-0 w-full bg-neon  border-2 border-neon rounded-4xl"
      />
      <Link
        to=""
        smooth
        duration={600}
        className="cursor-pointer"
        onClick={() => handleScrollTo(0)}
      >
        {scrollSection === 0 ? (
          <NavBarAnimation title={lang === "es" ? "Inicio" : "Home"} />
        ) : (
          <span>{lang === "es" ? "Inicio" : "Home"}</span>
        )}
      </Link>
      <Link
        to=""
        smooth
        duration={600}
        className="cursor-pointer text-nowrap"
        onClick={() => handleScrollTo(542)}
      >
        {scrollSection === 1 ? (
          <NavBarAnimation title={lang === "es" ? "Sobre mi" : "About me"} />
        ) : (
          <span>{lang === "es" ? "Sobre mi" : "About me"}</span>
        )}
      </Link>
      <Link
        to="skills"
        smooth
        duration={600}
        className="cursor-pointer"
      >
        {scrollSection === 2 ? (
          <NavBarAnimation title={lang === "es" ? "Habilidades" : "Skills"} />
        ) : (
          <span>{lang === "es" ? "Habilidades" : "Skills"}</span>
        )}
      </Link>
      <Link
        to="Project"
        smooth
        duration={600}
        className="cursor-pointer"
      >
        {scrollSection === 3 ? (
          <NavBarAnimation title={lang === "es" ? "Proyectos" : "Projects"} />
        ) : (
          <span>{lang === "es" ? "Proyectos" : "Projects"}</span>
        )}
      </Link>
      <Link
        to="degrees"
        smooth
        duration={600}
        className="cursor-pointer"
      >
        {scrollSection === 4 ? (
          <NavBarAnimation title={lang === "es" ? "Formación" : "Degrees"} />
        ) : (
          <span>{lang === "es" ? "Formación" : "Degrees"}</span>
        )}
      </Link>
      <LanguageSwitch />
    </nav>
  );
}
