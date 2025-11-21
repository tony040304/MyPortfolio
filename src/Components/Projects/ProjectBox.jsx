import React, { useState } from "react";
import { motion } from "framer-motion";
import ButtonProject from "./ButtonProject";

const x = -180;
const x1 = 180;
const x2 = 0;

const ProjectBox = ({ setOpen }) => {
  const handleOpened = (newOpen) => {
    setOpen(newOpen);
  };
  return (
    <div className="flex flex-col justify-between">
      <div className="relative flex justify-center mt-10 h-[300px]">
        <motion.div
          initial={{ x: x, y: 0, scale: 1, rotate: -10 }}
          whileHover={{ scale: 1.1, x: -350 }}
          transition={{ type: "spring" }}
          className="rounded-lg shadow-lg border md:w-96 absolute bg-neon cursor-pointer"
          onClick={() => handleOpened("MMep")}
        >
          <img
            src="/MMep.jpg"
            alt="desk"
            className="rounded-lg shadow-md shadow-neon"
          />
        </motion.div>

        <motion.div
          initial={{ x: x1, y: 0, scale: 1, rotate: 10 }}
          whileHover={{ scale: 1.1, x: 350 }}
          transition={{ type: "spring" }}
          onClick={() => handleOpened("TuReserva")}
          className="rounded-lg shadow-lg border md:w-96 absolute bg-neon cursor-pointer"
        >
          <img
            src="/TuReserva.jpg"
            alt="desk"
            className="rounded-lg shadow-md shadow-neon"
          />
        </motion.div>

        <motion.div
          initial={{ x: x2, y: -30, scale: 1 }}
          whileHover={{ scale: 1.2, x: 0 }}
          transition={{ type: "spring" }}
          onClick={() => handleOpened("Optica")}
          className="rounded-lg shadow-lg border md:w-96 absolute bg-neon cursor-pointer"
        >
          <img
            src="/WebOptica.jpg"
            alt="desk"
            className="rounded-lg shadow-md shadow-neon"
          />
        </motion.div>
      </div>
      <div className="mt-20">
        <ButtonProject />
      </div>
    </div>
  );
};

export default ProjectBox;
