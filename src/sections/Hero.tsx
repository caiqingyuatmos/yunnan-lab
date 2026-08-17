import { useState } from "react";
import ContourCanvas from "../components/ContourCanvas";
import { HERO_STATS, SITE } from "../data/content";

const MARQUEE =
  "GREATER MEKONG SUBREGION · METEOROLOGICAL DISASTERS · CLIMATE RESOURCES · LOW-LATITUDE HIGHLAND · MONSOON · ";

export default function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="home" className="relative min-h-screen bg-navy-deep overflow-hidden flex flex-col">
      {/* 生成式等值线背景 */}
      <ContourCanvas paused={paused} className="absolute inset-0 h-full w-full" />
      {/* 底部压暗，保证可读性 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#061a30] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061a30]/80 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 md:px-10 pt-32 pb-10">
        <p
          className="hero-rise eyebrow text-[#8cb4e7] mb-6 md:mb-8"
          style={{ "--hero-delay": "100ms" } as React.CSSProperties}
        >
          云南省重点实验室
        </p>

        <h1 className="font-serif-sc font-semibold text-[#f3f0ec] leading-[1.18] text-[30px] md:text-[56px] lg:text-[64px] max-w-5xl">
          <span className="hero-rise block" style={{ "--hero-delay": "220ms" } as React.CSSProperties}>
            云南省大湄公河次区域
          </span>
          <span className="hero-rise block" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
            <span className="text-[#8cb4e7]">气象灾害与气候资源</span>重点实验室
          </span>
        </h1>

        <p
          className="hero-rise mt-6 md:mt-8 max-w-2xl font-display text-[15px] md:text-[17px] leading-relaxed tracking-wide text-[#b9d0ee]/85"
          style={{ "--hero-delay": "480ms" } as React.CSSProperties}
        >
          Yunnan Key Laboratory of{" "}
          <span className="text-[#e8f1fb]">Met</span>eorological Disasters and Climate Resources in the Greater{" "}
          <span className="text-[#e8f1fb]">Mek</span>ong Subregion{" "}
          <span className="text-[#e8f1fb]">({SITE.enShort})</span>
        </p>

        <p
          className="hero-rise mt-5 max-w-2xl text-[16.5px] md:text-[17.5px] leading-9 text-[#b9d0ee]/75"
          style={{ "--hero-delay": "580ms" } as React.CSSProperties}
        >
          2023 年获批筹建，2025 年通过建设期验收。依托{SITE.host}，联合云南省气候中心、成都信息工程大学，
          立足云南、辐射大湄公河次区域，开展气候动力学、气候资源与气象灾害防灾减灾研究。
        </p>

        <div
          className="hero-rise mt-9 md:mt-11 flex flex-wrap items-center gap-4"
          style={{ "--hero-delay": "700ms" } as React.CSSProperties}
        >
          <a
            href="#research"
            className="group inline-flex items-center gap-3 border border-[#8cb4e7]/60 px-7 py-3.5 text-[15.5px] tracking-[0.2em] text-[#f3f0ec] transition-all duration-500 hover:bg-[#8cb4e7] hover:text-[#061a30]"
          >
            研究方向
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </a>
          <a
            href="#news"
            className="inline-flex items-center gap-3 px-2 py-3.5 text-[15.5px] tracking-[0.2em] text-[#b9d0ee]/80 transition-colors hover:text-[#f3f0ec] nav-link"
          >
            学术动态
          </a>
        </div>
      </div>

      {/* 漂移英文饰带 */}
      <div className="relative z-10 overflow-hidden border-t border-[#8cb4e7]/15 py-3 select-none">
        <div className="animate-drift flex whitespace-nowrap font-display text-[11px] tracking-[0.35em] text-[#8cb4e7]/45">
          <span className="pr-4">{MARQUEE.repeat(3)}</span>
          <span className="pr-4">{MARQUEE.repeat(3)}</span>
        </div>
      </div>

      {/* 数据条 */}
      <div className="relative z-10 border-t border-[#8cb4e7]/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4 px-5 md:px-10">
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 md:py-8 ${i > 0 ? "border-l border-[#8cb4e7]/15 pl-5 md:pl-8" : ""} ${
                i === 2 ? "max-md:border-l-0 max-md:pl-0 max-md:border-t max-md:border-[#8cb4e7]/15" : ""
              } ${i === 3 ? "max-md:border-t max-md:border-[#8cb4e7]/15" : ""}`}
            >
              <p className="font-display text-[30px] md:text-[40px] font-light leading-none text-[#f3f0ec]">
                {s.value}
              </p>
              <p className="mt-2 text-[15px] text-[#b9d0ee]/85">{s.label}</p>
              <p className="mt-0.5 text-[13px] tracking-wider text-[#8cb4e7]/50">{s.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 背景动画开关 */}
      <button
        onClick={() => setPaused((v) => !v)}
        className="absolute bottom-[148px] md:bottom-[132px] right-5 md:right-10 z-20 hidden sm:flex items-center gap-2 border border-dashed border-[#8cb4e7]/40 px-3.5 py-1.5 text-[10.5px] tracking-[0.18em] text-[#8cb4e7]/70 transition-colors hover:text-[#f3f0ec] hover:border-[#8cb4e7]"
        aria-pressed={paused}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${paused ? "bg-[#8cb4e7]/40" : "bg-[#8cb4e7] animate-pulse"}`} />
        {paused ? "播放背景" : "暂停背景"}
      </button>
    </section>
  );
}
