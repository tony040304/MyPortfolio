import TeamBox from "../Team/TeamBox";
import TeamBoxPhone from "../Team/TeamBoxPhone";
import Section from "./Section";

const images = ["anto.jpg", "noee.jpg", "martu.jpg"];

export default function Team() {
  return (
    <Section
      id="team"
      title="TEAM"
      bg="bg-gradient-to-b from-slate-900/90 to-gray-950 text-white"
    >
      <p className="max-w-2xl text-lg text-gray-300">
        Un grupo de soñadores detrás de cámara, unidos por la misma pasión: el
        cine.
      </p>
      <div className="hidden md:block">
        <TeamBox />
      </div>
      <div className="block md:hidden">
        <TeamBoxPhone images={images} />
      </div>
    </Section>
  );
}
