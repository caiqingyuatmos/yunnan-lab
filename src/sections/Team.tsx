import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ContourRings from "../components/ContourRings";
import {
  INTROS,
  LEADERS,
  PILLARS,
  SITE,
  TEAM_FACTS,
  TEAM_MEMBERS,
  TEAM_UNITS,
  type Member,
  type TeamDirectoryMember,
} from "../data/content";

const CORE_TITLES = new Set(["教授", "教授级高级工程师"]);

function Monogram({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#093e72] ${
        large ? "h-[92px] w-[92px]" : "h-[72px] w-[72px]"
      }`}
    >
      <ContourRings
        viewBox="0 0 100 100"
        cx={62}
        cy={30}
        radii={[18, 32, 46, 60, 74]}
        className="absolute inset-0 h-full w-full opacity-45"
      />
      <span
        className={`relative font-serif-sc font-semibold text-[#f3f0ec] ${
          large ? "text-[34px]" : "text-[26px]"
        }`}
      >
        {name.charAt(0)}
      </span>
    </div>
  );
}

function LeaderCard({ m, i }: { m: Member; i: number }) {
  const inner = (
    <>
      <div className="flex items-center gap-5">
        <Monogram name={m.name} large />
        <div>
          <p className="eyebrow text-[#093e72]/60">{m.role}</p>
          <h3 className="mt-1.5 font-serif-sc text-[26px] font-semibold text-[#0b2440]">{m.name}</h3>
          <p className="mt-0.5 text-[14px] text-[#0b2440]/60">{m.title}</p>
        </div>
      </div>
      <p className="mt-6 flex-1 text-[15.5px] leading-8 text-[#0b2440]/72">{m.note}</p>
      <p className="mt-5 border-t hairline-t pt-4 font-display text-[13px] tracking-[0.18em] uppercase text-[#093e72]/55">
        {m.org}
        {m.profileUrl ? " · 个人主页" : ""}
      </p>
    </>
  );

  return (
    <Reveal delay={i * 90}>
      {m.profileUrl ? (
        <a
          href={m.profileUrl}
          className="member-card flex h-full flex-col bg-white/60 p-7 md:p-8 border border-[#093e72]/10 no-underline text-inherit transition-colors hover:bg-white"
        >
          {inner}
        </a>
      ) : (
        <div className="member-card flex h-full flex-col bg-white/60 p-7 md:p-8 border border-[#093e72]/10">
          {inner}
        </div>
      )}
    </Reveal>
  );
}

export default function Team() {
  const [unit, setUnit] = useState<(typeof TEAM_UNITS)[number]>("全部");
  const [keyword, setKeyword] = useState("");
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return TEAM_MEMBERS.filter((m) => {
      const unitOk = unit === "全部" || m.unit === unit;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q);
      return unitOk && qOk;
    });
  }, [unit, keyword]);

  return (
    <section id="team" className="bg-[#ebe5e0] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading num="02" en="Research Team" title="科研团队" intro={INTROS.team} />

        <div className="mb-10 grid grid-cols-2 gap-px border border-[#093e72]/12 bg-[#093e72]/12 md:grid-cols-4">
          {TEAM_FACTS.map((f) => (
            <div key={f.label} className="bg-[#ebe5e0] px-5 py-6">
              <p className="font-display text-[36px] font-light leading-none text-[#093e72]">
                {f.value}
                <span className="ml-1 text-[16px] text-[#093e72]/55">{f.unit}</span>
              </p>
              <p className="mt-2 text-[14.5px] text-[#0b2440]/65">{f.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {LEADERS.map((m, i) => (
            <LeaderCard key={m.name} m={m} i={i} />
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <div className="mb-8 flex items-center gap-5">
            <h3 className="font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#0b2440]">学术骨干</h3>
            <span className="h-px flex-1 bg-[#093e72]/15" />
            <span className="eyebrow text-[#093e72]/50">Faculty</span>
          </div>
        </Reveal>
        <div className="grid gap-px bg-[#093e72]/12 sm:grid-cols-2 lg:grid-cols-3 border border-[#093e72]/12">
          {PILLARS.map((m, i) => (
            <Reveal key={m.name} delay={i * 60} className="bg-[#ebe5e0]">
              <div className="member-card group flex h-full items-start gap-5 bg-[#ebe5e0] p-6">
                <Monogram name={m.name} />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <h4 className="font-serif-sc text-[20px] font-semibold text-[#0b2440]">{m.name}</h4>
                    <span className="text-[13px] text-[#093e72]/70">{m.role}</span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#0b2440]/55">{m.title}</p>
                  <p className="mt-2.5 text-[14.5px] leading-7 text-[#0b2440]/70">{m.org}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <button
            type="button"
            onClick={() => setDirectoryOpen((v) => !v)}
            aria-expanded={directoryOpen}
            className="flex w-full items-center gap-5 border border-[#093e72]/15 bg-white/50 px-5 py-5 text-left transition-colors hover:bg-white/80 md:px-7"
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#0b2440]">
                实验室主要成员
              </h3>
              <p className="mt-1 text-[15px] text-[#0b2440]/55">共 {TEAM_MEMBERS.length} 人 · 点击{directoryOpen ? "收起" : "展开"}名录</p>
            </div>
            <span className="eyebrow hidden text-[#093e72]/50 sm:block">Directory</span>
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[#093e72]/25 text-[#093e72] transition-transform duration-300 ${
                directoryOpen ? "rotate-45" : ""
              }`}
              aria-hidden
            >
              +
            </span>
          </button>
        </Reveal>

        {directoryOpen && (
          <div className="border border-t-0 border-[#093e72]/15 bg-white/30 p-5 md:p-7">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] text-[#0b2440]/55">当前显示 {filtered.length} 位成员</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {TEAM_UNITS.map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-3 py-1.5 text-[14px] tracking-wide transition-colors ${
                        unit === u
                          ? "bg-[#093e72] text-[#f3f0ec]"
                          : "border border-[#093e72]/20 text-[#0b2440]/70 hover:border-[#093e72]/50"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="检索姓名 / 职称 / 邮箱"
                  className="h-10 w-full border border-[#093e72]/20 bg-white/70 px-3 text-[15px] text-[#0b2440] outline-none placeholder:text-[#0b2440]/35 focus:border-[#093e72] sm:w-56"
                  aria-label="检索团队成员"
                />
              </div>
            </div>

            <div className="hidden overflow-hidden border border-[#093e72]/12 md:block">
              <table className="w-full text-left text-[15.5px]">
                <thead className="bg-[#093e72] text-[#b9d0ee]">
                  <tr>
                    <th className="px-5 py-3 font-medium">姓名</th>
                    <th className="px-5 py-3 font-medium">职称</th>
                    <th className="px-5 py-3 font-medium">单位</th>
                    <th className="px-5 py-3 font-medium">邮箱</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m) => (
                    <MemberRow key={`${m.unit}-${m.name}`} member={m} />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-px border border-[#093e72]/12 bg-[#093e72]/12 md:hidden">
              {filtered.map((m) => (
                <article key={`${m.unit}-${m.name}`} className="bg-[#ebe5e0] p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <NameLink member={m} className="font-serif-sc text-[19px] font-semibold text-[#0b2440]" />
                    {CORE_TITLES.has(m.title) && (
                      <span className="text-[13px] tracking-[0.16em] text-[#093e72]/60">核心</span>
                    )}
                  </div>
                  <p className="mt-1 text-[14.5px] text-[#0b2440]/60">
                    {m.title} · {m.unit}
                  </p>
                  <a href={`mailto:${m.email}`} className="mt-2 block break-all font-display text-[14px] text-[#093e72]">
                    {m.email}
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}

        <Reveal className="mt-16 md:mt-20">
          <div className="flex flex-col items-start justify-between gap-6 border border-[#093e72]/15 bg-[#093e72] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="eyebrow text-[#8cb4e7]">Co-Construction</p>
              <h3 className="mt-2 font-serif-sc text-[22px] md:text-[26px] font-semibold text-[#f3f0ec]">
                局校协同 · 三家共建
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {SITE.coBuild.map((o) => (
                <span
                  key={o}
                  className="border border-[#8cb4e7]/40 px-5 py-2.5 text-[15px] tracking-wide text-[#b9d0ee]"
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NameLink({ member, className }: { member: TeamDirectoryMember; className: string }) {
  if (member.profileUrl) {
    return (
      <a href={member.profileUrl} className={`${className} underline-offset-2 hover:underline`}>
        {member.name}
      </a>
    );
  }
  return <span className={className}>{member.name}</span>;
}

function MemberRow({ member }: { member: TeamDirectoryMember }) {
  return (
    <tr className="border-t border-[#093e72]/10 bg-white/40 transition-colors hover:bg-white/80">
      <td className="px-5 py-3 font-medium text-[#0b2440]">
        <NameLink member={member} className="text-[#0b2440]" />
      </td>
      <td className="px-5 py-3 text-[#0b2440]/70">{member.title}</td>
      <td className="px-5 py-3 text-[#0b2440]/70">{member.unit}</td>
      <td className="px-5 py-3">
        <a href={`mailto:${member.email}`} className="font-display text-[14.5px] text-[#093e72] hover:underline">
          {member.email}
        </a>
      </td>
    </tr>
  );
}
