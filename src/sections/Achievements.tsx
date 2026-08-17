import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ContourRings from "../components/ContourRings";
import { ACHIEVE_NOTE, ACHIEVE_STATS, HIGHLIGHTS, INTROS } from "../data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(value * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display font-light leading-none text-[44px] md:text-[56px] text-[#f3f0ec]">
      {n}
      <span className="ml-1 text-[16px] md:text-[18px] text-[#8cb4e7]">{suffix}</span>
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-navy-deep py-24 md:py-36">
      {/* 背景装饰：静态等值线 */}
      <ContourRings
        viewBox="0 0 800 800"
        cx={400}
        cy={400}
        radii={[80, 140, 200, 260, 320, 380]}
        className="pointer-events-none absolute -right-64 -top-64 h-[720px] w-[720px] opacity-[0.12]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          dark
          num="04"
          en="Achievements"
          title="科研成果"
          intro={INTROS.achievements}
        />

        {/* 数据 */}
        <div className="grid grid-cols-2 gap-y-10 border-y border-[#8cb4e7]/15 py-10 md:grid-cols-4 md:py-12">
          {ACHIEVE_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className={`${i > 0 ? "md:border-l md:border-[#8cb4e7]/15 md:pl-8" : ""}`}>
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-3 text-[14.5px] tracking-wide text-[#b9d0ee]/75">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 亮点成果 */}
        <div className="mt-14 grid gap-px bg-[#8cb4e7]/12 md:grid-cols-2 border border-[#8cb4e7]/12">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={(i % 2) * 90} className="bg-navy-deep">
              <article className="group flex h-full flex-col bg-navy-deep p-7 md:p-9 transition-colors duration-500 hover:bg-[#0a2547]">
                <div className="flex items-center justify-between">
                  <span className="border border-[#8cb4e7]/35 px-3 py-1 text-[13px] tracking-[0.2em] text-[#8cb4e7]">
                    {h.tag}
                  </span>
                  <span className="font-display text-[15px] text-[#8cb4e7]/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-serif-sc text-[20px] md:text-[22px] font-semibold leading-8 text-[#f3f0ec]">
                  {h.href ? (
                    <a
                      href={h.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[#8cb4e7]"
                    >
                      {h.title}
                    </a>
                  ) : (
                    h.title
                  )}
                </h3>
                <p className="mt-3 text-[15.5px] leading-8 text-[#b9d0ee]/70">{h.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-[14.5px] leading-7 text-[#8cb4e7]/50">
            {ACHIEVE_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
