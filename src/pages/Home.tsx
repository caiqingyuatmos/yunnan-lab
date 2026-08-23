import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import LabFilm from "../sections/LabFilm";
import Research from "../sections/Research";
import Team from "../sections/Team";
import Organization from "../sections/Organization";
import Achievements from "../sections/Achievements";
import Service from "../sections/Service";
import News from "../sections/News";
import Footer from "../sections/Footer";
import Reveal from "../components/Reveal";
import ContourRings from "../components/ContourRings";
import { assetUrl, MISSION } from "../data/content";

/** 使命宣言带 —— 深蓝整幅 statement 区 */
function Mission() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 md:py-20">
      <ContourRings
        viewBox="0 0 600 600"
        cx={300}
        cy={300}
        radii={[50, 95, 140, 185, 230, 275]}
        className="pointer-events-none absolute -left-40 -bottom-56 h-[520px] w-[520px] opacity-[0.14]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[#8cb4e7]">Mission</p>
            <p className="mt-6 font-serif-sc text-[22px] font-medium leading-[1.65] text-[#f3f0ec] md:text-[28px] xl:whitespace-nowrap">
              {MISSION.statement}
            </p>
            <p className="mt-5 max-w-3xl text-[16.5px] leading-8 text-[#b9d0ee]/75">{MISSION.body}</p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-[14.5px] tracking-wider text-[#b9d0ee]/70">
              <span>观测 · Observation</span>
              <span>实验 · Experiment</span>
              <span>研究 · Research</span>
              <span>应用 · Application</span>
              <span>人才培养 · Education</span>
            </div>
          </Reveal>
          <Reveal className="flex justify-center lg:col-span-4 lg:justify-end" delay={120}>
            <img
              src={assetUrl("images/logo.png")}
              alt="实验室标识"
              className="h-auto w-[220px] rounded-full object-cover shadow-[0_20px_50px_rgba(6,26,48,0.45)] md:w-[280px] lg:w-[320px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <LabFilm />
        <Research />
        <Team />
        <Organization />
        <Achievements />
        <Service />
        <News />
      </main>
      <Footer />
    </div>
  );
}
