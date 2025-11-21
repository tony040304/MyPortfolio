import React from "react";
import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";
import { useLanguage } from "../../Hook/LanguageHook";

const ButtonProject = () => {
  const { lang } = useLanguage();
  return (
    <div>
      <h1 className="text-2xl font-mono text-neon ">
        {lang === "es" ? "Encontra mas proyectos en" : "Find more projects at"}
      </h1>
      <div
        onClick={() => window.open("https://github.com/tony040304", "_blank")}
        className="flex flex-row items-center justify-center mt-2 gap-2"
      >
        <button className="px-4 py-2 bg-zinc-950 text-neon border-2 border-zinc-900 rounded-2xl transition delay-150 duration-300 ease-in-out shadow-zinc-700/80 hover:shadow-md hover:-translate-y-1 hover:scale-110 hover:bg-neon hover:text-zinc-900">
          <GithubLogoIcon size={20} />
        </button>
        <button
          onClick={() =>
            window.open(
              "https://www.linkedin.com/in/antonio-torralba04/",
              "_blank"
            )
          }
          className="px-4 py-2 bg-zinc-950 text-neon border-2 border-zinc-900 rounded-2xl transition delay-150 duration-300 ease-in-out shadow-zinc-700/50 hover:shadow-md hover:-translate-y-1 hover:scale-110 hover:bg-neon hover:text-zinc-900"
        >
          <LinkedinLogoIcon size={20} />
        </button>
      </div>
    </div>
  );
};

export default ButtonProject;
