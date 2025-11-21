import React, { Children } from "react";
import { motion } from "framer-motion";
import { XCircleIcon } from "@phosphor-icons/react";
import { title } from "framer-motion/client";
import { SkillsDiv } from "../SkillsDiv";

const PopUpProject = ({ setOpen, title, paragraph, image, children, link }) => {
  const handleWindowOpen = () => {
    window.open({ link }, "_blank");
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/70 z-50 flex justify-center items-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-zinc-900 text-neon px-2 py-6 rounded-xl md:w-1/2"
      >
        <XCircleIcon
          size={32}
          className="inset-0"
          onClick={() => setOpen("")}
        />
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-xl">{title}</h1>
          <p className="text-base text-wrap font-mono md:w-5/6 p-2">
            {paragraph}
          </p>
          <div className="p-2 flex flex-row">{children}</div>
          <div className="flex justify-center items-center">
            <img
              src={image}
              alt=""
              onClick={() => window.open(link, "_blank")}
              className="h-64 object-top  object-cover rounded-xl border-2 shadow-xl cursor-pointer"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PopUpProject;
