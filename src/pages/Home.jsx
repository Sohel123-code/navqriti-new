import Hero from "../components/hero/Hero";
import About from "../components/sections/About";
import CompanyFilm from "../components/sections/CompanyFilm";
import Technology from "../components/sections/Technology";
import Industries from "../components/sections/Industries";

export default function Home({ motionEnabled, toggleMotion }) {
  return (
    <main id="main">
      <Hero
        motionEnabled={motionEnabled}
        toggleMotion={toggleMotion}
      />
      <About motionEnabled={motionEnabled} />
      <Technology motionEnabled={motionEnabled} />
      <CompanyFilm motionEnabled={motionEnabled} />
      <Industries />
    </main>
  );
}
