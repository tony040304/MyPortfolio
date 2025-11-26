import React from "react";
import Section from "./Section";
import { Link } from "react-scroll";
import { useLanguage } from "../Hook/LanguageHook";
import setScroll from "../Hook/setScroll";

const Welcome = () => {
  const { lang } = useLanguage();
  const { handleScrollTo } = setScroll();

  return (
    <Section
      id="welcome"
      title={
        lang === "es" ? "Bienvenido a mi portafolio" : "Welcome to my portfolio"
      }
      bg="text-gray-300 justify-center min-h-screen"
    >
      <button className="px-6 py-3 bg-neon text-zinc-900 font-semibold rounded-xl transition delay-150 duration-300 ease-in-out shadow-zinc-600/50 shadow-sm hover:shadow-zinc-600/50 hover:-translate-y-1 hover:scale-110 hover:bg-zinc-900 hover:text-neon cursor-pointer">
        <div className="block md:hidden">
          <Link to="" onClick={() => handleScrollTo(400)} smooth duration={600}>
            {lang === "es" ? "Sobre mi" : "About me"}
          </Link>
        </div>
        <div className="hidden md:block">
          <Link to="" onClick={() => handleScrollTo(540)} smooth duration={600}>
            {lang === "es" ? "Sobre mi" : "About me"}
          </Link>
        </div>
      </button>
    </Section>
  );
};

export default Welcome;
