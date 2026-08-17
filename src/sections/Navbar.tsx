import { useEffect, useState } from "react";
import { assetUrl, NAV, SITE } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#061a30]/90 backdrop-blur-md shadow-[0_1px_0_rgba(140,180,231,0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10 py-3.5">
        <a href="#home" className="flex items-center gap-3 group">
          <span className="block h-10 w-10 overflow-hidden rounded-full bg-[#f3f0ec] p-[3px] shrink-0">
            <img src={assetUrl("images/logo.png")} alt="实验室标识" className="h-full w-full object-cover rounded-full" />
          </span>
          <span className="min-w-0 max-w-[16rem] leading-tight sm:max-w-[24rem] lg:max-w-[22rem] xl:max-w-none">
            <span className="block text-[12.5px] md:text-[14px] font-medium text-[#f3f0ec] tracking-wide">
              {SITE.name}
            </span>
            <span className="mt-0.5 hidden font-display text-[10px] tracking-[0.18em] text-[#8cb4e7]/80 uppercase sm:block">
              Yunnan Key Laboratory
            </span>
          </span>
        </a>

        {/* 桌面导航 */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`nav-link text-[13.5px] tracking-wider transition-colors ${
                active === n.id ? "active text-[#f3f0ec]" : "text-[#b9d0ee]/75 hover:text-[#f3f0ec]"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* 移动端按钮 */}
        <button
          className="lg:hidden flex flex-col justify-center gap-[5px] h-10 w-10 items-end"
          onClick={() => setOpen((v) => !v)}
          aria-label="打开菜单"
        >
          <span className={`h-px bg-[#f3f0ec] transition-all ${open ? "w-6 rotate-45 translate-y-[3px]" : "w-6"}`} />
          <span className={`h-px bg-[#f3f0ec] transition-all ${open ? "w-6 -rotate-45 -translate-y-[3px]" : "w-4"}`} />
        </button>
      </div>

      {/* 移动端菜单 */}
      <div
        className={`lg:hidden overflow-hidden bg-[#061a30]/95 backdrop-blur-md transition-[max-height] duration-500 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 pb-5 pt-1">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-[#8cb4e7]/10 py-3 text-[15px] text-[#b9d0ee] hover:text-[#f3f0ec]"
            >
              <span>{n.label}</span>
              <span className="font-display text-[10px] tracking-[0.2em] uppercase text-[#8cb4e7]/50">
                {n.en}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
