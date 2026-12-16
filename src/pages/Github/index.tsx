import { display, mono } from "../../theme";
import SectionHeader from "../../components/SectionHeader";
import Reveal from "../../components/Reveal";

type Card = {
  title: string;
  en: string;
  url: string;
};

const cards: Card[] = [
  {
    title: "综合状态卡",
    en: "Stats Card",
    url: "https://github-readme-stats.vercel.app/api?username=HuckOps&show_icons=true&theme=transparent&bg_color=00000000&title_color=f4f4f5&text_color=a1a1aa&icon_color=a78bfa&hide_border=true",
  },
  {
    title: "常用语言卡",
    en: "Top Languages",
    url: "https://github-readme-stats.vercel.app/api/top-langs/?username=HuckOps&layout=compact&theme=transparent&bg_color=00000000&title_color=f4f4f5&text_color=a1a1aa&hide_border=true",
  },
  {
    title: "贡献连续性",
    en: "Streak Stats",
    url: "https://streak-stats.demolab.com/?user=HuckOps&hide_border=true&background=00000000&stroke=27272A&ring=A78BFA&fire=A78BFA&currStreakLabel=A78BFA&sideLabels=E4E4E7&dates=71717A&currStreakNum=E4E4E7&sideNums=E4E4E7",
  },
  {
    title: "贡献热力图",
    en: "Activity Graph",
    url: "https://fabianocouto-activity-graph.vercel.app/graph?username=HuckOps&theme=transparent&bg_color=00000000&color=a1a1aa&line=a78bfa&area=true&area_color=a78bfa33&days=30&hide_border=true",
  },
];

export default function Github() {
  return (
    <div>
      {/* 引言 */}
      <section>
        <div className={`${mono} text-xs uppercase tracking-[0.3em] text-violet-400`}>
          GitHub
        </div>
        <h1
          className={`${display} mt-4 text-3xl font-bold leading-tight tracking-tight text-zinc-50 sm:text-4xl`}
        >
          这里是我公开在 GitHub 上的一些状态。
        </h1>
        <p className="mt-5 max-w-2xl leading-[1.85] text-zinc-400">
          下面这些卡片展示综合状态、常用语言、贡献连续性、近 30
          天的贡献热力图，以及主要仓库的 Star 变化；数据都由第三方服务实时生成。
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <img
            src="https://img.shields.io/github/followers/HuckOps?style=flat-square&color=a78bfa&labelColor=18181B&label=followers"
            alt="followers"
            className="ignore inline-block h-6"
            loading="lazy"
          />
        </div>
      </section>

      {/* 状态卡列表 */}
      <section className="mt-16 space-y-10">
        {cards.map((c, i) => (
          <Reveal key={c.title}>
            <SectionHeader no={String(i + 1).padStart(2, "0")} title={c.title} en={c.en} />
            <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 transition-colors hover:border-zinc-700">
              <img
                src={c.url}
                alt={c.title}
                className="ignore mx-auto block w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
