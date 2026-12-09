import React from "react";
import Section from "./Section";
import SkillsH3, { SkillsDiv, DivChildren } from "./SkillsDiv";
import { useLanguage } from "../Hook/LanguageHook";
import { motion } from "framer-motion";

const Skills = () => {
  const { lang } = useLanguage();
  return (
    <Section
      id="skills"
      title={lang === "es" ? "Mis habilidades" : "My skills"}
      bg="text-gray-300 justify-center min-h-screen"
    >
      <motion.div
        initial={{ opacity: 0, x: 150 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="flex bg-zinc-900 w-fit gap-3 py-4 px-6 rounded-2xl border-2 border-neon flex-col items-center">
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
          <div className="flex bg-zinc-900 w-fit gap-3 py-4 px-6 rounded-2xl border-2 border-neon flex-col items-center">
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
        <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-8 md:gap-0">
          <div className="flex bg-zinc-900 w-fit gap-3 py-4 px-6 rounded-2xl border-2 border-neon flex-col items-center mx-8">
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
          <div className="flex bg-zinc-900 w-fit gap-3 py-4 px-6 rounded-2xl border-2 border-neon flex-col items-center mx-8">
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
          <div className="flex bg-zinc-900 w-fit gap-3 py-4 px-6 rounded-2xl border-2 border-neon flex-col items-center mx-8">
            <SkillsH3 title={lang === "es" ? "Base de Datos" : "Data Base"} />
            <DivChildren>
              <SkillsDiv skill="SQL Server" />
              <SkillsDiv skill="MySQL" />
            </DivChildren>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default Skills;
