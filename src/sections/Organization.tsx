import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { ACADEMIC_COMMITTEE, INTROS, ORG_CHART } from "../data/content";

const LINE = "bg-[#093e72]/25";

export default function Organization() {
  const { top, mid, rooms, base } = ORG_CHART;
  const chairs = ACADEMIC_COMMITTEE.filter((m) => m.role !== "委员");
  const members = ACADEMIC_COMMITTEE.filter((m) => m.role === "委员");

  return (
    <section id="organization" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading num="03" en="Organization" title="组织框架" intro={INTROS.organization} />

        <Reveal>
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto w-fit border border-[#093e72]/25 bg-white/70 px-8 py-5 text-center">
              <p className="eyebrow text-[#093e72]/60">Academic Committee</p>
              <p className="mt-1.5 font-serif-sc text-[22px] font-semibold text-[#0b2440]">{top.name}</p>
              <p className="mt-1 text-[14.5px] text-[#0b2440]/60">{top.note}</p>
            </div>

            <Connector />

            <div className="mx-auto w-fit bg-[#093e72] px-10 py-6 text-center shadow-[0_20px_50px_-24px_rgba(6,26,48,0.6)]">
              <p className="eyebrow text-[#8cb4e7]">Directorate</p>
              <p className="mt-1.5 font-serif-sc text-[22px] font-semibold text-[#f3f0ec]">{mid.name}</p>
              <p className="mt-1 text-[14.5px] text-[#b9d0ee]/80">{mid.note}</p>
            </div>

            <ForkToThree />

            <div className="grid items-stretch gap-6 md:grid-cols-3 md:gap-x-6 md:gap-y-0">
              {rooms.map((node) => (
                <div
                  key={node.name}
                  className="flex h-full min-h-[148px] flex-col justify-center border border-[#093e72]/20 bg-white/60 p-6 text-center"
                >
                  <p className="font-display text-[13.5px] tracking-[0.2em] text-[#7fa8d9]">{node.note}</p>
                  <p className="mt-2 font-serif-sc text-[17.5px] font-semibold leading-7 text-[#0b2440]">
                    {node.name}
                  </p>
                </div>
              ))}

              <div className="relative col-span-3 hidden h-14 md:block">
                <div className="grid h-full grid-cols-3 gap-6">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="relative">
                      <span
                        className={`absolute left-1/2 -top-px h-[calc(100%+2px)] w-px -translate-x-1/2 ${LINE}`}
                      />
                    </div>
                  ))}
                </div>
                <span
                  className={`absolute top-1/2 h-px ${LINE}`}
                  style={{
                    left: "calc((100% - 3rem) / 6)",
                    right: "calc((100% - 3rem) / 6)",
                  }}
                />
              </div>

              {base.map((b) => (
                <div
                  key={b}
                  className="border border-[#093e72]/15 bg-[#ebe5e0] px-5 py-5 text-center text-[15px] leading-6 text-[#0b2440]/80 md:text-[15.5px]"
                >
                  {b}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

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
    <div className="flex justify-center">
      <span className={`block h-10 w-px ${LINE} md:h-12`} />
    </div>
  );
}

/** 实验室主任 → 三个研究方向 */
function ForkToThree() {
  return (
    <>
      <div className="flex justify-center md:hidden">
        <span className={`block h-10 w-px ${LINE}`} />
      </div>
      <div className="relative hidden h-12 md:block">
        <span className={`absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 ${LINE}`} />
        <span
          className={`absolute top-6 h-px ${LINE}`}
          style={{
            left: "calc((100% - 3rem) / 6)",
            right: "calc((100% - 3rem) / 6)",
          }}
        />
        <div className="absolute inset-x-0 top-6 grid h-6 grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="relative">
              <span className={`absolute left-1/2 top-0 h-[calc(100%+1px)] w-px -translate-x-1/2 ${LINE}`} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

