/* prettier-ignore-file */
/* eslint-disable */
import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Section from "./Section";
import { useLanguage } from "../Hook/LanguageHook";
import data from "../Studies.json";

const Degrees = () => {
  const { lang } = useLanguage();
  const Studies = data[lang].studies;
  const Experiences = data[lang].experience;
  const allItems = [...Studies, ...Experiences];

  const containerRef = useRef(null);
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)
  const reduceMotion = useReducedMotion()

  const handleOpened = (newOpen) => {
    setOpen(newOpen);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
      setViewportHeight(window.innerHeight)
    }

    measure()

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(track)
    window.addEventListener('resize', measure)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [allItems.length])

  const imageX = (index) => useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? [-12, 12] : [12, -12]
  )

  return (
    <Section
      id="degrees"
      ref={containerRef}
      title={lang === "es" ? "Estudios y Experiencia" : "Studies and Experience"}
      bg="bg-white"
      textColor="text-zinc-900"
      titleClassName="sticky top-14 md:top-20 z-20 bg-white py-3"
      flex="relative"
    >
      <motion.div ref={trackRef} style={{ x }} className='flex items-start gap-4 px-4 md:gap-4 md:px-8 lg:px-16'>
        {allItems.map((item, index) => (
          <motion.div
            key={index}
            style={{
              x: reduceMotion ? 0 : imageX(index),
              scale: reduceMotion ? 1 : 1.2,
            }}
            className={`w-96 object-cover ${item.z} hover:bg-zinc-900 hover:text-neon border rounded-2xl p-5 h-fit shadow-md hover:shadow-lg transition-all shadow-neon/50`}
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-sm opacity-70">
              {item.institution} • {item.year}
            </p>
            <p className="mt-2 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default Degrees;
