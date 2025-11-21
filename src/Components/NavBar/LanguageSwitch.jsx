import { motion } from "framer-motion";
import { useLanguage } from "../../Hook/LanguageHook";

export default function LanguageSwitch() {
  const { lang, toggleLanguage } = useLanguage();

  const isOn = lang === "en"; // true = inglés
  return (
    <button
      onClick={toggleLanguage}
      className={`
        w-14 h-6 
        bg-neutral-300 dark:bg-neutral-700
        rounded-full 
        flex items-center
        p-1
      `}
      style={{
        justifyContent: isOn ? "flex-start" : "flex-end",
      }}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="
          w-6 h-4 bg-purple-600 
          rounded-full shadow-md flex justify-center items-center
        "
      >
        {isOn ? (
          <div>
            <img src="/Inglaterra.png" alt="" />
          </div>
        ) : (
          <div>
            <img src="/Eshpaña.png" alt="" />
          </div>
        )}
      </motion.div>
    </button>
  );
}
