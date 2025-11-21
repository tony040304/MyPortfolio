import React, { useState } from "react";
import ProjectBox from "./Projects/ProjectBox";
import Section from "./Section";
import PopUpProject from "./Projects/PopUpProject";
import { p } from "framer-motion/client";
import { SkillsDiv } from "./SkillsDiv";
import ProjectBoxSmallScreen from "./Projects/ProjectBoxSmallScreen";
import { useLanguage } from "../Hook/LanguageHook";

const paragraphMMep =
  "Este es un software para un estudio de abogados el cual facilita la organizacion de los clientes, ya que tiene una alerta la cual la setea el abogado para saber cuando debe contactarse con el cliente, tambien se le pueden cargar fichas y casos judiciales a los clientes y de esta forma se puede acceder rapido y ganar tiempo";
const paragraphOptica =
  "Esta es una landing page para Optica del Siglo. Se creo con el fin de adquirir mas clientes potenciales. Tambien busque un estilo minimalista con la paleta de colores de la optica, utilice animaciones para que sea mas visual y me centre en conseguir una buena calificacion SEO";
const paragraphTuReserva =
  "TuReserva es una pagina web la cual va a permitir a los establecimientos crear diferentes tipos de servicios. Y los usuarios van a poder reservarlos unicamente con su numero de telefono, de esta forma los usuario van a poder hacer una reserva en 2s";

const paragraphMMepE =
  "This is a software solution for a law firm that simplifies client organization. It includes an alert system configured by the lawyer to know when to contact a client. You can also add client records and legal cases, allowing quick access and saving valuable time.";
const paragraphOpticaE =
  "This is a landing page for Optica del Siglo. It was created to attract more potential clients. I aimed for a minimalist style using the brand’s color palette, added animations to enhance the visual experience, and focused on achieving strong SEO performance.";
const paragraphTuReservaE =
  "TuReserva is a web platform that allows businesses to create different types of services, and users can book them using only their phone number. This lets users make a reservation in just two seconds.";

const imgMMep = "/MMep.jpg";
const imgOptica = "/WebOptica.jpg";
const imgTuReserva = "/TuReserva.jpg";

const Projects = () => {
  const [open, setOpen] = useState("");
  const image = [imgMMep, imgOptica, imgTuReserva];
  const { lang } = useLanguage();

  return (
    <Section
      id="Project"
      title={lang === "es" ? "Proyectos" : "Projects"}
      bg="bg-zinc-900"
      textColor="text-neon"
    >
      <div className="hidden md:block">
        <ProjectBox setOpen={setOpen} />
      </div>
      <div className="block md:hidden">
        <ProjectBoxSmallScreen setOpen={setOpen} image={image} />
      </div>

      {open != "" || open === 0 ? (
        <PopUpProject
          setOpen={setOpen}
          title={
            open === "MMep" || open === 0
              ? "Estudio MMep"
              : open === "Optica" || open === 1
              ? "Optica del Siglo"
              : "TuReserva"
          }
          paragraph={
            open === "MMep" || open === 0
              ? lang === "es"
                ? paragraphMMep
                : paragraphMMepE
              : open === "Optica" || open === 1
              ? lang === "es"
                ? paragraphOptica
                : paragraphOpticaE
              : lang === "es"
              ? paragraphTuReserva
              : paragraphTuReservaE
          }
          image={
            open === "MMep" || open === 0
              ? imgMMep
              : open === "Optica" || open === 1
              ? imgOptica
              : imgTuReserva
          }
          link={
            open === "MMep" || open === 0
              ? "https://www.youtube.com/watch?v=nZQyfGf7rS0"
              : open === 1 || open === "Optica"
              ? "https://opticadelsiglo.com.ar/"
              : "https://youtu.be/xARr7ci0kI4"
          }
        >
          {open === "Optica" || open === 1 ? (
            <div className="p-2 flex flex-row gap-2">
              <SkillsDiv skill="React" />
              <SkillsDiv skill="Tailwind Css" />
              <SkillsDiv skill="Motion" />
            </div>
          ) : open === "MMep" || open == 0 ? (
            <div className="p-2 flex flex-col md:flex-row gap-2">
              <div className="flex flex-row  gap-2">
                <SkillsDiv skill="C#" />
                <SkillsDiv skill="ASP.Net Core" />
                <SkillsDiv skill="EntityFramework" />
              </div>
              <div className="flex flex-row  gap-2">
                <SkillsDiv skill="SQL Server" />
                <SkillsDiv skill="Azure" />
              </div>
            </div>
          ) : (
            <div className="p-2 flex flex-col md:flex-row gap-2">
              <div className="flex flex-row  gap-2">
                <SkillsDiv skill="C#" />
                <SkillsDiv skill="ASP.Net Core" />
                <SkillsDiv skill="EntityFramework" />
              </div>
              <div className="flex flex-row  gap-2">
                <SkillsDiv skill="SQL Server" />
                <SkillsDiv skill="React" />
                <SkillsDiv skill="Tailwind Css" />
              </div>
            </div>
          )}
        </PopUpProject>
      ) : (
        <></>
      )}
    </Section>
  );
};

export default Projects;
