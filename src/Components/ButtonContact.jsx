import React from "react";
import { motion } from "framer-motion";

const ButtonContact = ({ children, color, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ filter: "blur(10px)" }}
      animate={{ filter: "none" }}
    >
      <button
        onClick={onClick}
        className={`px-6 py-2 rounded-2xl transition delay-150 duration-300 ease-in-out shadow-md hover:shadow-lg hover:-translate-y-1 hover:scale-110 text-white ${color} cursor-pointer`}
      >
        {children}
      </button>
    </motion.div>
  );
};

export default ButtonContact;
