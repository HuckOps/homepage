import { display, mono } from "../../theme";
import SectionHeader from "../../components/SectionHeader";
import Reveal from "../../components/Reveal";
import { projects, importent, type Project } from "../../data/projects";

const stack = "Golang · Linux 系统运维 · 爬虫开发 · 区块链智能合约";

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const inner = (
    <>
      <span
        className={`${display} w-14 shrink-0 text-3xl font-semibold tabular-nums text-zinc-800 transition-colors duration-300 group-hover:text-violet-400`}
      >
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="ignore flex items-center gap-2.5 text-xl font-medium text-zinc-100 transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-300">
          {p.name}
          <i className="fa-solid fa-arrow-right text-xs text-violet-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </h3>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-zinc-500">
          {p.desc}
        </p>
      </div>
      {p.meta && (
        <span
          className={`${mono} hidden shrink-0 text-xs text-zinc-500 sm:block`}
        >
          {p.meta === "开发中" ? (
            <span className="text-emerald-400">● 开发中</span>
          ) : (
            p.meta
          )}
        </span>
      )}
    </>
  );

  const cls =
    "group flex items-baseline gap-x-5 border-b border-zinc-800/60 py-7 last:border-b-0 sm:gap-x-7";

  return (
    <li>
      {p.url ? (
        <a href={p.url} target="_blank" rel="noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero 首屏 */}
      <section className="relative pb-16 pt-8 sm:pb-20 sm:pt-12">
        {/* 背景描边大字 */}
        <div
          aria-hidden
          className={`text-outline ${display} pointer-events-none absolute -top-8 right-0 select-none text-[clamp(150px,26vw,340px)] font-bold leading-none tracking-tighter`}
        >
          OPS
        </div>

        <div className="relative">
          <p
            className={`${mono} animate-fade-up text-xs uppercase tracking-[0.35em] text-violet-400`}
          >
            Ops · Infra · Automation
          </p>

          <h1
            className={`${display} animate-fade-up mt-6 max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl`}
            style={{ animationDelay: "80ms" }}
          >
            你好，我是{" "}
            <span className="bg-gradient-to-r from-violet-300 to-violet-500 bg-clip-text text-transparent">
              Huck
            </span>
            。
          </h1>

          <p
            className="animate-fade-up mt-7 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            从大厂到自由职业，一直在跟
            <span className="text-zinc-100">系统和自动化</span>打交道。
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="https://github.com/huckops"
              target="_blank"
              rel="noreferrer"
              className="ignore inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:bg-violet-400"
            >
              <i className="fa-brands fa-github" /> GitHub
            </a>
            <a
              href="https://blog.huckops.xyz"
              target="_blank"
              rel="noreferrer"
              className="ignore inline-flex items-center gap-2 rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-zinc-500 hover:text-zinc-100"
            >
              <i className="fa-solid fa-feather" /> 博客
            </a>
            <a
              href="https://t.me/Huck"
              target="_blank"
              rel="noreferrer"
              className="ignore inline-flex items-center gap-2 rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-zinc-500 hover:text-zinc-100"
            >
              <i className="fa-brands fa-telegram" /> Telegram
            </a>
          </div>

          <div
            className="animate-fade-up mt-16 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-zinc-800/60 pt-6"
            style={{ animationDelay: "320ms" }}
          >
            <span
              className={`${mono} text-[0.65rem] uppercase tracking-[0.3em] text-zinc-600`}
            >
              背景
            </span>
            <span className="text-sm text-zinc-500">
              网易集团 · 小米集团 · 现自由职业
            </span>
          </div>
        </div>
      </section>

      {/* 关于 */}
      <Reveal>
        <section className="mt-24">
          <SectionHeader no="01" title="关于" en="About" />
          <div className="max-w-2xl space-y-5 text-[1.05rem] leading-[1.9] text-zinc-400">
            <p>
              早些年在<span className="text-zinc-200">网易集团</span>和
              <span className="text-zinc-200">
                小米集团
              </span>
              做高级软件研发工程师，做的是运维开发与云计算相关的事。后来离开大厂，开始自己接项目、做产品。
            </p>
            <p>
              技术上主要在做运维自动化、爬虫开发、Linux
              系统运维，最近几年也写区块链智能合约；后端主力语言是
              Golang。不写代码的时候，我在准备法考，不想做律师的程序员不是好力工。
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span
              className={`${mono} text-[0.65rem] uppercase tracking-[0.3em] text-violet-400`}
            >
              Stack
            </span>
            <span className={`${mono} text-sm text-zinc-400`}>{stack}</span>
          </div>
        </section>
      </Reveal>

      {/* 精选作品 */}
      <Reveal>
        <section className="mt-24">
          <SectionHeader no="02" title="精选作品" en="Featured" />
          <ul>
            {projects.map((p, i) => (
              <ProjectRow key={p.name} p={p} i={i} />
            ))}
          </ul>
        </section>
      </Reveal>

      {/* 重点项目 */}
      <Reveal>
        <section className="mt-20">
          <SectionHeader no="03" title="重点项目" en="Key Projects" />
          <ul>
            {importent.map((p, i) => (
              <ProjectRow key={p.name} p={p} i={i} />
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
