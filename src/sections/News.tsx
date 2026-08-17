import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { INTROS, NEWS, type NewsItem } from "../data/content";

const CATEGORY_STYLE: Record<string, string> = {
  通知公告: "border-[#7fa8d9]/60 text-[#093e72]",
  实验室动态: "border-[#093e72]/40 text-[#093e72]",
  学术会议: "border-[#093e72]/40 text-[#093e72]",
  学术报告: "border-[#7fa8d9]/60 text-[#093e72]",
};

function newsIdFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("news/")) return hash.slice(5);
  return null;
}

function openNews(id: string) {
  window.location.hash = `news/${id}`;
}

function closeNews() {
  window.location.hash = "news";
}

export default function News() {
  const [activeId, setActiveId] = useState<string | null>(() =>
    typeof window === "undefined" ? null : newsIdFromHash(),
  );

  useEffect(() => {
    const sync = () => setActiveId(newsIdFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (!activeId) return;
    document.getElementById("news")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeId]);

  const article = NEWS.find((n) => n.id === activeId) ?? null;

  return (
    <section id="news" className="bg-[#ebe5e0] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading num="06" en="News & Events" title="学术动态" intro={INTROS.news} />

        {article ? (
          <NewsDetail article={article} onBack={closeNews} />
        ) : (
          <div className="border-t hairline-t">
            {NEWS.map((n, i) => (
              <Reveal key={n.id} delay={Math.min(i, 3) * 60}>
                <button
                  type="button"
                  onClick={() => openNews(n.id)}
                  className="news-row group grid w-full cursor-pointer grid-cols-1 gap-4 border-b hairline-b py-7 text-left md:grid-cols-12 md:items-start md:gap-8 md:py-9"
                >
                  <div className="md:col-span-2">
                    <span className="font-display text-[28px] md:text-[34px] font-light text-[#093e72]/80">
                      {n.date}
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <span
                      className={`inline-block border px-3 py-1 text-[13px] tracking-[0.15em] ${CATEGORY_STYLE[n.category]}`}
                    >
                      {n.category}
                    </span>
                  </div>
                  {n.image && (
                    <div className="overflow-hidden bg-[#d8d2cc] md:col-span-3">
                      <img
                        src={n.image}
                        alt={n.imageCaption ?? n.title}
                        className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className={n.image ? "md:col-span-5" : "md:col-span-8"}>
                    <h3 className="font-serif-sc text-[20px] md:text-[24px] font-semibold leading-8 text-[#0b2440] transition-colors group-hover:text-[#093e72]">
                      {n.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-[15.5px] leading-8 text-[#0b2440]/62">{n.desc}</p>
                    <span className="mt-4 inline-block text-[14px] tracking-[0.16em] text-[#093e72]/55 transition-colors group-hover:text-[#093e72]">
                      阅读正文 →
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function NewsDetail({ article, onBack }: { article: NewsItem; onBack: () => void }) {
  return (
    <article className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-[15px] tracking-wide text-[#093e72]/70 transition-colors hover:text-[#093e72]"
      >
        ← 返回动态列表
      </button>

      <div className="flex flex-wrap items-center gap-3">
        <span className={`inline-block border px-3 py-1 text-[13px] tracking-[0.15em] ${CATEGORY_STYLE[article.category]}`}>
          {article.category}
        </span>
        <span className="font-display text-[20px] font-light text-[#093e72]/70">{article.date}</span>
      </div>

      <h3 className="mt-5 font-serif-sc text-[28px] md:text-[38px] font-semibold leading-snug text-[#0b2440]">
        {article.title}
      </h3>

      {article.image && (
        <figure className="mt-8">
          <div className="overflow-hidden bg-[#d8d2cc]">
            <img src={article.image} alt={article.imageCaption ?? article.title} className="w-full object-cover" />
          </div>
          {article.imageCaption && (
            <figcaption className="mt-3 text-center text-[14.5px] text-[#0b2440]/50">{article.imageCaption}</figcaption>
          )}
        </figure>
      )}

      <p className="mt-8 border-l-2 border-[#7fa8d9] pl-4 text-[17px] font-medium leading-9 text-[#0b2440]/85">
        {article.desc}
      </p>

      <div className="mt-8 space-y-5 border-t hairline-t pt-8 text-[17px] leading-9 text-[#0b2440]/75">
        {article.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-12 border-t hairline-t pt-6">
        <button
          type="button"
          onClick={onBack}
          className="text-[15px] tracking-wide text-[#093e72] transition-colors hover:text-[#061a30]"
        >
          返回动态列表
        </button>
      </div>
    </article>
  );
}
