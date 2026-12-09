import React from "react";
import { motion } from "framer-motion";

const NavBarAnimation = ({ title, rounded = 'rounded-4xl' }) => {
  return (
    <motion.span
      initial={{ opacity: 0.2, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className={`p-2 bg-neon ${rounded} text-zinc-900 font-bold text-nowrap`}
    >
      {title}
    </motion.span>
  );
};

export default NavBarAnimation;
