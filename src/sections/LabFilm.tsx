import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { assetUrl } from "../data/content";

export default function LabFilm() {
  return (
    <section id="lab-film" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          en="Laboratory Film"
          title="建设成效"
          intro="通过影像了解实验室建设历程、科研平台与区域气象服务成果。"
        />

        <Reveal>
          <div className="mx-auto max-w-5xl border border-[#093e72]/15 bg-[#061a30]">
            <video
              className="aspect-video w-full bg-black object-contain"
              controls
              poster={assetUrl("videos/lab-intro-poster.jpg")}
              preload="metadata"
              playsInline
              aria-label="云南省大湄公河次区域实验室建设成效视频"
            >
              <source src={assetUrl("videos/lab-intro.mp4")} type="video/mp4" />
              您的浏览器暂不支持视频播放，请升级浏览器后重试。
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
