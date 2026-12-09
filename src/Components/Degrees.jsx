import React, { useRef } from "react";
import {
  motion as Motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "../Hook/LanguageHook";
import data from "../Studies.json";

const TimelineCard = ({
  item,
  index,
  itemCount,
  progress,
  reduceMotion,
  category,
}) => {
  const cardProgress = useTransform(progress, [0, 1], [0, itemCount - 1]);
  const opacity = useTransform(
    cardProgress,
    [index - 1, index, index + 1],
    [0, 1, 0]
  );

  return (
    <div
      className={
        reduceMotion
          ? "w-full"
          : "flex h-full w-screen shrink-0 items-center justify-center px-6"
      }
      style={
        reduceMotion
          ? undefined
          : { marginRight: index < itemCount - 1 ? "-35vw" : 0 }
      }
    >
      <Motion.article
        style={reduceMotion ? undefined : { opacity }}
        className="w-full max-w-2xl rounded-2xl border border-zinc-300 p-6 shadow-md shadow-neon/50 transition-colors duration-200 hover:bg-zinc-900 hover:text-neon md:p-8"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-zinc-500">
          {category}
        </p>
        <h3 className="text-xl font-semibold md:text-2xl">{item.title}</h3>
        <p className="mt-1 text-sm opacity-70">
          {item.institution} • {item.year}
        </p>
        <p className="mt-4 text-sm leading-relaxed md:text-base">
          {item.desc}
        </p>
        {!reduceMotion && (
          <p className="mt-6 text-xs font-medium text-zinc-500">
            {index + 1} / {itemCount}
          </p>
        )}
      </Motion.article>
    </div>
  );
};

const Degrees = () => {
  const { lang } = useLanguage();
  const allItems = [...data[lang].studies, ...data[lang].experience];
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const itemCount = allItems.length;
  const scrollScreensPerCard = 1.6;
  const sectionHeight =
    100 + (itemCount - 1) * scrollScreensPerCard * 100;
  const trackWidth = 100 + (itemCount - 1) * 65;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${-(((itemCount - 1) * 65) / trackWidth) * 100}%`]
  );

  return (
    <section
      id="degrees"
      ref={containerRef}
      className="relative w-full bg-white text-zinc-900"
      style={{ height: reduceMotion ? "auto" : `${sectionHeight}svh` }}
    >
      <div
        className={
          reduceMotion
            ? "px-6 py-24 text-center"
            : "sticky top-0 flex h-svh flex-col overflow-hidden bg-white px-6 pb-8 pt-24 text-center"
        }
      >
        <h2 className="mb-6 w-full shrink-0 text-wrap font-serif text-3xl font-bold md:text-5xl">
          {lang === "es" ? "Estudios y Experiencia" : "Studies and Experience"}
        </h2>

        {!reduceMotion && (
          <div
            className="mb-6 h-1 w-full shrink-0 overflow-hidden rounded-full bg-zinc-200"
            aria-hidden="true"
          >
            <Motion.div
              className="h-full origin-left rounded-full bg-neon"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        )}

        <div
          className={
            reduceMotion
              ? "mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2"
              : "min-h-0 flex-1 overflow-hidden"
          }
        >
          <Motion.div
            className={
              reduceMotion
                ? "contents"
                : "flex h-full items-center"
            }
            style={
              reduceMotion
                ? undefined
                : {
                    x,
                    width: `${trackWidth}vw`,
                  }
            }
          >
            {allItems.map((item, index) => (
              <TimelineCard
                key={`${item.title}-${item.institution}`}
                item={item}
                index={index}
                itemCount={itemCount}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
                category={
                  index < data[lang].studies.length
                    ? lang === "es"
                      ? "Estudios"
                      : "Education"
                    : lang === "es"
                      ? "Experiencia"
                      : "Experience"
                }
              />
            ))}
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Degrees;
