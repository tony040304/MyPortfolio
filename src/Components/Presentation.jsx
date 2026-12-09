import React from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import {
  LinkedinLogoIcon,
  EnvelopeSimpleOpenIcon,
  WhatsappLogoIcon,
  ReadCvLogoIcon,
} from "@phosphor-icons/react";
import ButtonContact from "./ButtonContact";
import MyAlert from "./Notification/MyAlert";
import { useLanguage } from "../Hook/LanguageHook";

const Presentation = () => {
  const [showAlert, setShowAlert] = React.useState(false);
  const { lang } = useLanguage();
  const handleClick = (type) => {
    window.open(type, "_blank");
  };
  const handleCopy = () => {
    navigator.clipboard.writeText("antoniotorralba0403@gmail.com");
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
  };

  return (
    <Section
      id="presentation"
      title="Antonio Torralba"
      bg="bg-zinc-900 justify-center"
      textColor="text-neon"
    >
      <div className="flex flex-col lg:flex-row w-full lg:-ml-6 justify-center items-center">
        <motion.img
          src="/cho.jpg"
          alt="Yo"
          className="w-34 h-32 mb-4 lg:w-24 lg:h-24 rounded-full object-top object-cover"
        />
        <motion.p
          className="text-base max-w-3xl text-gray-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {lang === "es"
            ? "Hola, soy Antonio. Desarrollador Full Stack y profesor de Gestión de Desarrollo de Software y Metodología de Sistemas. Cuento con una sólida formación en desarrollo web y de software, trabajando con React, C#, .NET y SQL Server. Me destaco por la resolución de problemas, el trabajo en equipo y la capacidad de rendir bajo presión. Tengo experiencia construyendo aplicaciones escalables y soluciones a medida para distintos clientes."
            : "Hello, I am Antonio. Full Stack Developer and instructor of Software Development Management and Systems Methodology. I have a solid background in web and software development, working with React, C#, .NET, and SQL Server. I am known for problem-solving, teamwork, and performing well under pressure. I have experience building scalable applications and custom solutions for a variety of clients."}
        </motion.p>
      </div>
      <div className="flex flex-row items-center justify-center mt-8 gap-4">
        <ButtonContact
          onClick={() =>
            handleClick("https://www.linkedin.com/in/antonio-torralba04")
          }
          color="bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/50"
        >
          <LinkedinLogoIcon size={24} />
        </ButtonContact>
        <ButtonContact
          onClick={() => handleCopy()}
          color="bg-gradient-to-r from-red-700 to-orange-500 shadow-red-500/50"
        >
          <EnvelopeSimpleOpenIcon size={24} />
        </ButtonContact>
        <ButtonContact
          onClick={() => handleClick("https://wa.me/3416465444")}
          color="bg-gradient-to-r from-green-500 to-green-400 shadow-green-500/50"
        >
          <WhatsappLogoIcon size={24} />
        </ButtonContact>
        <ButtonContact
          onClick={() =>
            handleClick(
              "https://drive.google.com/drive/folders/13KGLvYu_jLUa7QcS97JYvs6uLKrGPZxj?usp=sharing"
            )
          }
          color="bg-neon shadow-neon/50"
        >
          <h1 className="font-bold font-sans text-zinc-900">CV</h1>
        </ButtonContact>
      </div>
      {showAlert && (
        <div className="">
          <MyAlert />
        </div>
      )}
    </Section>
  );
};

export default Presentation;
