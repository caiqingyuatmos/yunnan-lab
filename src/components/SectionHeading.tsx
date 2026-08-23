import Reveal from "./Reveal";

/** 编号编辑式节标题：大号衬线数字 + 中文标题 + 英文小标签 */
export default function SectionHeading({
  num,
  title,
  en,
  dark = false,
  intro,
}: {
  num?: string;
  title: string;
  en: string;
  dark?: boolean;
  intro?: string;
}) {
  return (
    <Reveal>
      <div className="mb-14 md:mb-20">
        <div className="flex items-end justify-between gap-6">
          <div className="flex items-baseline gap-5 md:gap-8">
            {num ? (
              <span
                className={`font-display leading-none text-[64px] md:text-[110px] font-light select-none ${
                  dark ? "text-[#8cb4e7]/40" : "text-[#093e72]/25"
                }`}
              >
                {num}
              </span>
            ) : null}
            <div className="pb-1 md:pb-3">
              <p className={`eyebrow mb-2 md:mb-3 ${dark ? "text-[#8cb4e7]" : "text-[#093e72]"}`}>
                {en}
              </p>
              <h2
                className={`font-serif-sc font-semibold leading-tight text-[30px] md:text-[46px] ${
                  dark ? "text-[#f3f0ec]" : "text-[#0b2440]"
                }`}
              >
                {title}
              </h2>
            </div>
          </div>
          <div
            className={`hidden md:block h-px flex-1 mb-5 ${
              dark ? "bg-[#8cb4e7]/25" : "bg-[#093e72]/15"
            }`}
          />
        </div>
        {intro && (
          <p
            className={`mt-6 max-w-3xl text-[17px] leading-9 ${
              dark ? "text-[#b9d0ee]/80" : "text-[#0b2440]/70"
            }`}
          >
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}
