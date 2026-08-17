import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { INTROS, SERVICE_SYSTEMS, SERVICES } from "../data/content";

export default function Service() {
  return (
    <section id="service" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          num="05"
          en="Outreach & Service"
          title="社会服务"
          intro={INTROS.service}
        />

        <Reveal>
          <div className="mb-8 flex items-center gap-5">
            <h3 className="font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#0b2440]">
              业务化系统与平台
            </h3>
            <span className="h-px flex-1 bg-[#093e72]/15" />
            <span className="eyebrow text-[#093e72]/50">Operational Systems</span>
          </div>
        </Reveal>

        <div className="grid gap-8 md:gap-10 md:grid-cols-2">
          {SERVICE_SYSTEMS.map((sys, i) => (
            <Reveal key={sys.id} delay={(i % 2) * 80}>
              <article className="flex h-full flex-col border border-[#093e72]/12 bg-paper">
                <div className="overflow-hidden bg-[#ebe5e0]">
                  <img
                    src={sys.image}
                    alt={sys.name}
                    className="h-[200px] w-full object-cover object-top md:h-[240px]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <p className="text-[13.5px] tracking-[0.14em] text-[#093e72]/60">{sys.owner}</p>
                  <h4 className="mt-2 font-serif-sc text-[20px] md:text-[23px] font-semibold leading-8 text-[#0b2440]">
                    {sys.name}
                  </h4>
                  <p className="mt-3 text-[16px] leading-8 text-[#0b2440]/70">{sys.desc}</p>
                  <ul className="mt-5 space-y-2 border-t hairline-t pt-4">
                    {sys.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-3 text-[15px] leading-7 text-[#0b2440]/75">
                        <span className="mt-[11px] h-[5px] w-[5px] shrink-0 rotate-45 bg-[#7fa8d9]" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <div className="mb-8 flex items-center gap-5">
            <h3 className="font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#0b2440]">服务案例</h3>
            <span className="h-px flex-1 bg-[#093e72]/15" />
            <span className="eyebrow text-[#093e72]/50">Service Cases</span>
          </div>
        </Reveal>

        <div className="grid gap-px border border-[#093e72]/12 bg-[#093e72]/12 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} delay={(i % 2) * 90} className="bg-paper">
              <article className="group relative flex h-full flex-col bg-paper p-8 md:p-12 transition-colors duration-500 hover:bg-white/70">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[17px] tracking-[0.18em] text-[#7fa8d9]">{s.num}</span>
                  <span className="text-[13px] tracking-[0.18em] text-[#093e72]/45">{s.meta}</span>
                </div>
                <h3 className="mt-6 font-serif-sc text-[24px] md:text-[28px] font-semibold text-[#0b2440]">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-lg text-[16px] leading-9 text-[#0b2440]/70">{s.desc}</p>
                <span className="mt-8 block h-px w-14 bg-[#7fa8d9] transition-all duration-500 group-hover:w-24" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
