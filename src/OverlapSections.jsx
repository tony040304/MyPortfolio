import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Welcome from "./Components/Welcome";
import Presentation from "./Components/Presentation";

export default function OverlapSections() {
  const containerRef = useRef(null);

  // scroll relativo al contenedor
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // offsets que funcionan bien para este caso
    offset: ["start end", "end start"],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // B baja/ sube desde 100% -> 0% mientras scrolleás la primera mitad
  const y = useTransform(smoothScrollProgress, [0, 1], ["175%", "0%"]);
  // fade: empieza transparente y se vuelve opaco
  const opacity = useTransform(smoothScrollProgress, [0.2, 0.4], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[130vh]">
      {/* Sección A: STICKY - se queda pegada en pantalla */}
      <div className="sticky top-0 h-screen flex items-center justify-center z-10">
        <Welcome />
      </div>

      {/* Sección B: ABSOLUTE y se mueve según el scroll */}
      <motion.div
        style={{ y, opacity }}
        className="absolute top-0 left-0 w-full h-screen flex items-center justify-center z-20"
      >
        <Presentation />
      </motion.div>

      {/* espaciador opcional para ver la segunda parte del scroll */}
      <div className="h-screen" />
    </div>
  );
}
