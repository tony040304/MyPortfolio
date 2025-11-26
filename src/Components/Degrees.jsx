/* prettier-ignore-file */
/* eslint-disable */
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Section from "./Section";
import { useLanguage } from "../Hook/LanguageHook";
import data from "../Studies.json";

const Degrees = () => {
  const { lang } = useLanguage();
  const Studies = data[lang].studies;
  const Experiences = data[lang].experience;

  const allItems = [...Studies, ...Experiences];

  const containerRef = useRef(null);
  const handleOpened = (newOpen) => {
    setOpen(newOpen);
  };
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xImage1=(x)=> useTransform(
    scrollYProgress,
    [0, 1],
    [x, "-1000%"]
  );

  return (
    <Section id='degrees' title={lang === "es" ? "Estudios y Experiencia" : "Studies and Experience"} bg="bg-white" textColor="text-zinc-900">
      <div ref={containerRef} className="h-[180vh] relative z-0">
        {allItems.map((item, index) => (
          <motion.div
            key={index}
            transition={{ type: 'spring', stiffness: 80 }}
            style={{ top: `${item.top}vh`,x: xImage1(item.startX) }}
            className={`w-96 object-cover absolute left-1/2 -translate-x-5/6 ${item.z} hover:bg-zinc-900 hover:text-neon border rounded-2xl p-5 h-fit shadow-md hover:shadow-lg transition-all shadow-neon/50`}
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-sm opacity-70">
              {item.institution} • {item.year}
            </p>
            <p className="mt-2 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Degrees;
