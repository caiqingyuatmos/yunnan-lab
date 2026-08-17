import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { ACADEMIC_COMMITTEE, INTROS, ORG_CHART } from "../data/content";

export default function Organization() {
  const { top, mid, rooms, office, base } = ORG_CHART;
  const chairs = ACADEMIC_COMMITTEE.filter((m) => m.role !== "委员");
  const members = ACADEMIC_COMMITTEE.filter((m) => m.role === "委员");

  return (
    <section id="organization" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading num="03" en="Organization" title="组织框架" intro={INTROS.organization} />

        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="mx-auto w-fit border border-[#093e72]/25 bg-white/70 px-8 py-5 text-center">
              <p className="eyebrow text-[#093e72]/60">Academic Committee</p>
              <p className="mt-1.5 font-serif-sc text-[22px] font-semibold text-[#0b2440]">{top.name}</p>
              <p className="mt-1 text-[14.5px] text-[#0b2440]/60">{top.note}</p>
            </div>
          </Reveal>

          <Connector />

          <Reveal>
            <div className="mx-auto w-fit bg-[#093e72] px-10 py-6 text-center shadow-[0_20px_50px_-24px_rgba(6,26,48,0.6)]">
              <p className="eyebrow text-[#8cb4e7]">Directorate</p>
              <p className="mt-1.5 font-serif-sc text-[22px] font-semibold text-[#f3f0ec]">{mid.name}</p>
              <p className="mt-1 text-[14.5px] text-[#b9d0ee]/80">{mid.note}</p>
            </div>
          </Reveal>

          <Connector />

          <div className="relative">
            <div className="absolute left-[12.5%] right-[12.5%] top-0 hidden h-px bg-[#093e72]/25 md:block" />
            <div className="grid gap-6 md:grid-cols-4">
              {rooms.map((r, i) => (
                <Reveal key={r.name} delay={i * 90}>
                  <div className="relative border border-[#093e72]/20 bg-white/60 p-6 pt-7 text-center md:mt-6">
                    <span className="absolute -top-px left-1/2 hidden h-6 w-px -translate-y-full bg-[#093e72]/25 md:block" />
                    <p className="font-display text-[13.5px] tracking-[0.2em] text-[#7fa8d9]">{r.note}</p>
                    <p className="mt-2 font-serif-sc text-[17.5px] font-semibold leading-7 text-[#0b2440]">
                      {r.name}
                    </p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={270}>
                <div className="relative border border-dashed border-[#093e72]/30 p-6 pt-7 text-center md:mt-6">
                  <span className="absolute -top-px left-1/2 hidden h-6 w-px -translate-y-full bg-[#093e72]/25 md:block" />
                  <p className="font-display text-[13.5px] tracking-[0.2em] text-[#093e72]/50">Office</p>
                  <p className="mt-2 font-serif-sc text-[17.5px] font-semibold text-[#0b2440]">{office.name}</p>
                  <p className="mt-1.5 text-[13.5px] leading-6 text-[#0b2440]/55">{office.note}</p>
                </div>
              </Reveal>
            </div>
          </div>

          <Connector />

          <Reveal>
            <div className="grid gap-px border border-[#093e72]/15 bg-[#093e72]/15 sm:grid-cols-3">
              {base.map((b) => (
                <div key={b} className="bg-[#ebe5e0] px-6 py-5 text-center text-[15.5px] text-[#0b2440]/80">
                  {b}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-20">
          <div className="mb-8 flex items-center gap-5">
            <h3 className="font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#0b2440]">
              学术委员会成员
            </h3>
            <span className="h-px flex-1 bg-[#093e72]/15" />
            <span className="eyebrow text-[#093e72]/50">{ACADEMIC_COMMITTEE.length} 人</span>
          </div>
        </Reveal>

        <div className="grid gap-px border border-[#093e72]/12 bg-[#093e72]/12 sm:grid-cols-2 lg:grid-cols-3">
          {chairs.map((m, i) => (
            <Reveal key={m.name} delay={i * 50} className="bg-paper">
              <div className="bg-paper p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-serif-sc text-[20px] font-semibold text-[#0b2440]">{m.name}</p>
                  <span className="text-[13px] tracking-[0.14em] text-[#093e72]">{m.role}</span>
                </div>
                <p className="mt-2 text-[15px] text-[#0b2440]/60">{m.title}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-px grid gap-px border border-t-0 border-[#093e72]/12 bg-[#093e72]/12 sm:grid-cols-2">
          {members.map((m) => (
            <div key={m.name} className="flex items-center justify-between gap-4 bg-paper px-6 py-4">
              <span className="font-medium text-[16px] text-[#0b2440]">{m.name}</span>
              <span className="text-[15px] text-[#0b2440]/55">{m.title}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] text-[#0b2440]/45">另设副主任三人；主任由学校聘任，副主任由主任任命。</p>
      </div>
    </section>
  );
}

function Connector() {
  return (
    <div className="flex justify-center py-0">
      <span className="block h-10 w-px bg-[#093e72]/25 md:h-12" />
    </div>
  );
}
