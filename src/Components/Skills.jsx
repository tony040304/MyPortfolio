import React from "react";
import Section from "./Section";
import SkillsH3, { SkillsDiv, DivChildren } from "./SkillsDiv";
import { useLanguage } from "../Hook/LanguageHook";

const Skills = () => {
  const { lang } = useLanguage();
  return (
    <Section
      id="skills"
      title={lang === "es" ? "Mis habilidades" : "My skills"}
      bg="bg-white justify-center min-h-screen"
    >
      <div className="flex flex-col md:flex-row justify-center items-center">
        <div className="flex gap-3 pt-2 pb-4 flex-col w-1/2 items-center">
          <SkillsH3 title="Front End" />
          <DivChildren>
            <SkillsDiv skill="HTML" />
            <SkillsDiv skill="CSS" />
            <SkillsDiv skill="JavaScript" />
          </DivChildren>
          <DivChildren>
            <SkillsDiv skill="React" />
            <SkillsDiv skill="Tailwind CSS" />
            <SkillsDiv skill="Motion" />
          </DivChildren>
        </div>
        <div className="flex gap-3 pt-2 pb-4 flex-col w-1/2 items-center">
          <SkillsH3 title="Back End" />
          <DivChildren>
            <SkillsDiv skill="C#" />
            <SkillsDiv skill=".Net" />
            <SkillsDiv skill="ASP.NET Core" />
          </DivChildren>
          <DivChildren>
            <SkillsDiv skill="Entity Framework" />
            <SkillsDiv skill="Pruebas unitarias" />
          </DivChildren>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center">
        <div className="flex gap-3 pt-2 pb-4 flex-col w-1/2 items-center mx-8">
          <SkillsH3 title={lang === "es" ? "Base de Datos" : "Data Base"} />
          <DivChildren>
            <SkillsDiv skill="SQL Server" />
            <SkillsDiv skill="MySQL" />
          </DivChildren>
        </div>
        <div className="flex gap-3 pt-2 pb-4 flex-col w-1/2 items-center mx-8">
          <SkillsH3
            title={lang === "es" ? "Herramientas y Cloud" : "Tools and Cloud"}
          />
          <DivChildren>
            <SkillsDiv skill="Git" />
            <SkillsDiv skill="GitHub" />
            <SkillsDiv skill="Visual Studio" />
          </DivChildren>
          <DivChildren>
            <SkillsDiv skill="Visual Studio Code" />
            <SkillsDiv skill="Postman" />
            <SkillsDiv skill="Azure" />
          </DivChildren>
        </div>
        <div className="flex gap-3 pt-2 pb-4 flex-col w-1/2 items-center mx-8">
          <SkillsH3
            title={lang === "es" ? "Analisis de datos" : "Data analyst"}
          />
          <DivChildren>
            <SkillsDiv skill="R" />
            <SkillsDiv skill="Tableau" />
          </DivChildren>
          <DivChildren>
            <SkillsDiv skill="SQL" />
            <SkillsDiv
              skill={lang === "es" ? "Hoja de calculo" : "SpreadSheet"}
            />
          </DivChildren>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
