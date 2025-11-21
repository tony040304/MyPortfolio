import React, { use } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../Hook/LanguageHook";

const MyAlert = () => {
  const { lang } = useLanguage();
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="fixed inset-0 z-50 flex justify-center items-start mt-16"
    >
      <div className="bg-zinc-400/80 text-white py-2 px-6 border-2 border-neon rounded-xl shadow-lg flex flex-row justify-center items-center">
        <h1 className="font-bold font-sm text-nowrap text-white">
          {lang === "es" ? "EMAIL COPIADO" : "EMAIL COPIED"}
        </h1>
      </div>
    </motion.div>
  );
};

export default MyAlert;
