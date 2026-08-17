import { assetUrl, FRIENDLY_LINKS, NAV, SITE } from "../data/content";

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-navy-deep">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className="block h-[60px] w-full opacity-40 md:h-[90px]">
        {[0, 1, 2, 3, 4].map((k) => (
          <path
            key={k}
            d={`M0 ${18 + k * 14} C 240 ${2 + k * 16}, 480 ${34 + k * 12}, 720 ${16 + k * 15} S 1200 ${30 + k * 13}, 1440 ${12 + k * 15}`}
            fill="none"
            stroke="#8cb4e7"
            strokeWidth="1"
            opacity={0.5 - k * 0.08}
          />
        ))}
      </svg>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10 pb-12 pt-14 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="block h-14 w-14 overflow-hidden rounded-full bg-[#f3f0ec] p-1">
                <img src={assetUrl("images/logo.png")} alt="实验室标识" className="h-full w-full rounded-full object-cover" />
              </span>
              <p className="eyebrow text-[#8cb4e7]">Yunnan Key Laboratory · Kunming</p>
            </div>
            <h2 className="mt-7 max-w-xl font-serif-sc text-[24px] md:text-[34px] font-semibold leading-[1.5] text-[#f3f0ec]">
              {SITE.name}
            </h2>
            <p className="mt-4 max-w-lg font-display text-[12px] leading-6 tracking-wide text-[#b9d0ee]/60">
              {SITE.enName} ({SITE.enShort})
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[#8cb4e7]/70">Sitemap</p>
            <ul className="mt-6 space-y-3.5">
              {NAV.slice(1).map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="nav-link text-[13.5px] text-[#b9d0ee]/80 transition-colors hover:text-[#f3f0ec]"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[#8cb4e7]/70">Contact</p>
            <ul className="mt-6 space-y-3.5 text-[13.5px] leading-7 text-[#b9d0ee]/80">
              <li>{SITE.address}</li>
              <li>邮编：{SITE.postcode}</li>
              <li>依托单位：{SITE.host}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-[#8cb4e7]/15 pt-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-[#8cb4e7]/70">友情链接 · 共建单位</p>
            <ul className="mt-4 flex flex-wrap gap-x-1 gap-y-2">
              {FRIENDLY_LINKS.coBuild.map((item, i) => (
                <li key={item.name} className="inline-flex items-center text-[13.5px]">
                  {i > 0 && <span className="mx-2.5 text-[#8cb4e7]/35">·</span>}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#b9d0ee]/80 transition-colors hover:text-[#f3f0ec]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[#8cb4e7]/70">友情链接 · 合作机构</p>
            <ul className="mt-4 flex flex-wrap gap-x-1 gap-y-2">
              {FRIENDLY_LINKS.partners.map((item, i) => (
                <li key={item.name} className="inline-flex items-center text-[13.5px]">
                  {i > 0 && <span className="mx-2.5 text-[#8cb4e7]/35">·</span>}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#b9d0ee]/80 transition-colors hover:text-[#f3f0ec]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#8cb4e7]/15 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[12px] tracking-wide text-[#b9d0ee]/50">
            © {new Date().getFullYear()} {SITE.name} · 版权所有
          </p>
          <p className="font-display text-[11px] tracking-[0.25em] uppercase text-[#8cb4e7]/40">
            Observing · Modeling · Serving the Greater Mekong
          </p>
        </div>
      </div>
    </footer>
  );
}
