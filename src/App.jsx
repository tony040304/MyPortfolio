import React from "react";
import NavBar from "./Components/NavBar/NavBar";
import NavBarPhone from "./Components/NavBar/NavBarPhone";
import Skills from "./Components/Skills";
import Projects from "./Components/Proyects";
import Degrees from "./Components/Degrees";
import LanguageHook from "./Hook/LanguageHook";
import OverlapSections from "./OverlapSections";

function App() {
  return (
    <LanguageHook>
      <div className="w-full overflow-x-hidden">
        <div className="hidden md:block">
          <NavBar />
        </div>
        <div className="block md:hidden">
          <NavBarPhone />
        </div>
        <OverlapSections />
        <Skills />
        <Projects />
        <Degrees />
      </div>
    </LanguageHook>
  );
}

export default App;
