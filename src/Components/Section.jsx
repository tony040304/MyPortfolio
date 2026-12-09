import { motion } from "framer-motion";
import React from "react";

const Section = React.forwardRef(
  (
    {
      id,
      title,
      children,
      bg = "bg-black",
      textColor = "text-zinc-900",
      titleClassName = "",
      size = "min-h-screen",
      flex = "flex flex-col"
    },
    ref
  ) => {
    return (
      <section
        id={id}
        ref={ref}
        className={`${bg} ${size} w-full ${flex} items-center text-center px-6 py-24`}
      >
        <motion.h1
          className={`md:text-5xl font-bold font-serif mb-6 w-screen text-3xl ${textColor} text-wrap ${titleClassName}`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {children}
        </motion.div>
      </section>
    );
  }
);

export default Section;
