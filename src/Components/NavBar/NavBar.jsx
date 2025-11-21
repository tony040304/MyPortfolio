import { Link } from "react-scroll";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import NavBarAnimation from "./NavBarAnimation";
import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../../Hook/LanguageHook";
import setScroll from "../../Hook/setScroll";

export default function NavBar() {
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

  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md text-white z-50 p-6 flex gap-4 md:gap-6 justify-center font-semibold text-sm xl:text-base">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 w-full bg-neon  border-2 border-neon rounded-4xl"
      />
      <Link
        to=""
        smooth
        duration={600}
        className="cursor-pointer"
        onClick={() => {
          setActive("welcome");
          handleScrollTo(0);
        }}
      >
        {scrollY <= 399 ? (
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
        onClick={() => {
          setActive("presentation");
          handleScrollTo(542);
        }}
      >
        {scrollY <= 999 && scrollY >= 400 ? (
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
        onClick={() => setActive("skills")}
      >
        {scrollY >= 1000 && scrollY <= 1899 ? (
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
        onClick={() => setActive("Project")}
      >
        {scrollY >= 1900 && scrollY <= 2435 ? (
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
        onClick={() => setActive("degrees")}
      >
        {scrollY >= 2436 ? (
          <NavBarAnimation title={lang === "es" ? "Formación" : "Degrees"} />
        ) : (
          <span>{lang === "es" ? "Formación" : "Degrees"}</span>
        )}
      </Link>
      <LanguageSwitch />
    </nav>
  );
}
