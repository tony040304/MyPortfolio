import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import ButtonProject from "./ButtonProject";

const ProjectBoxSmallScreen = ({ setOpen, image, nameImg }) => {
  const containerRef = useRef(null);
  const handleOpened = (newOpen) => {
    setOpen(newOpen);
  };
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // Imagen entra desde la izquierda y sale por la derecha
  const xImage1 = useTransform(smoothScrollProgress, [0, 1], ["100%", "-100%"]);

  // Imagen entra desde la derecha y sale por la izquierda
  const xImage2 = useTransform(smoothScrollProgress, [0, 1], ["200%", "-100%"]);

  const xImage3 = useTransform(smoothScrollProgress, [0, 1], ["300%", "-100%"]);
  return (
    <div>
      <div ref={containerRef} className="h-[200vh] relative z-0">
        {/* Imagen 1 */}
        <motion.img
          src="/TuReserva.jpg"
          className="w-96 object-cover absolute top-[10vh] left-1/2 -translate-x-5/6 rounded-2xl shadow-md shadow-zinc-200 hover:shadow-lg"
          style={{ x: xImage1 }}
          onClick={() => handleOpened("TuReserva")}
        />

        {/* Imagen 2 */}
        <motion.img
          src="/MMep.jpg"
          className="w-96 object-cover absolute top-[70vh] left-1/2 -translate-x-5/6 rounded-2xl shadow-md shadow-zinc-200 hover:shadow-lg"
          style={{ x: xImage2 }}
          onClick={() => handleOpened("MMep")}
        />

        {/* Imagen 3 */}
        <motion.img
          src="/WebOptica.jpg"
          className="w-96 object-cover absolute top-[130vh] left-1/2 -translate-x-5/6 rounded-2xl shadow-md shadow-zinc-200 hover:shadow-lg"
          style={{ x: xImage3 }}
          onClick={() => handleOpened("Optica")}
        />
      </div>
      <ButtonProject />
    </div>
  );
};

export default ProjectBoxSmallScreen;
