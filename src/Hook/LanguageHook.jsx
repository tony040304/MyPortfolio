import React, { createContext, useContext, useState } from "react";

const languageContext = createContext();

export const LanguageHook = ({ children }) => {
  const [lang, setLang] = useState("es");

  const toggleLanguage = () => {
    setLang((prevLang) => (prevLang === "es" ? "en" : "es"));
  };

  return (
    <languageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </languageContext.Provider>
  );
};
export default LanguageHook;
export const useLanguage = () => useContext(languageContext);
