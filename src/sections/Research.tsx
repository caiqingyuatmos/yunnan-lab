import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { DIRECTIONS, INTROS } from "../data/content";

export default function Research() {
  return (
    <section id="research" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          num="01"
          en="Research Directions"
          title="研究方向"
          intro={INTROS.research}
        />

        <div className="border-t hairline-t">
          {DIRECTIONS.map((d, i) => (
            <Reveal key={d.num} delay={i * 90}>
              <div className="direction-row group grid grid-cols-1 gap-6 border-b hairline-b py-10 md:grid-cols-12 md:gap-10 md:py-14 px-2 md:px-4 -mx-2 md:-mx-4">
                {/* 序号 */}
                <div className="md:col-span-2">
                  <span className="direction-num font-display text-[54px] md:text-[76px] font-light leading-none text-[#093e72]/30 transition-colors duration-500">
                    {d.num}
                  </span>
                </div>

                {/* 标题 + 描述 */}
                <div className="md:col-span-6">
                  <h3 className="font-serif-sc text-[24px] md:text-[34px] font-semibold leading-snug text-[#0b2440]">
                    {d.title}
                  </h3>
                  <p className="font-display mt-1.5 text-[13px] tracking-[0.14em] uppercase text-[#093e72]/55">
                    {d.en}
                  </p>
                  <p className="mt-5 max-w-xl text-[16.5px] leading-9 text-[#0b2440]/72">
                    {d.desc}
                  </p>
                </div>

                {/* 子课题 */}
                <div className="md:col-span-4">
                  <p className="eyebrow text-[#093e72]/60 mb-4">Key Topics</p>
                  <ul className="space-y-3.5">
                    {d.topics.map((tp) => (
                      <li key={tp} className="flex items-start gap-3 text-[15.5px] leading-7 text-[#0b2440]/80">
                        <span className="mt-[11px] h-[5px] w-[5px] shrink-0 rotate-45 bg-[#7fa8d9]" />
                        {tp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
