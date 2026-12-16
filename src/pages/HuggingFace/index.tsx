import { useEffect, useState } from "react";
import { display, mono } from "../../theme";
import SectionHeader from "../../components/SectionHeader";
import Reveal from "../../components/Reveal";

type Overview = {
  user: string;
  fullname: string;
  avatarUrl: string;
  isPro: boolean;
  numModels: number;
  numDatasets: number;
  numSpaces: number;
  numFollowers: number;
  numFollowing: number;
  numLikes: number;
  createdAt: string;
};

type Item = {
  id: string;
  downloads: number;
  likes: number;
  lastModified: string;
  private: boolean;
};

const API = "https://huggingface.co/api";

function fmt(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

function avatar(overview: Overview): string {
  const u = overview.avatarUrl || "";
  return u.startsWith("http") ? u : `https://huggingface.co${u}`;
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-t border-zinc-800 pt-3">
      <div className={`ignore ${display} text-3xl font-semibold text-zinc-100`}>
        {value}
      </div>
      <div
        className={`${mono} mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500`}
      >
        {label}
      </div>
    </div>
  );
}

function ItemRow({ item, kind }: { item: Item; kind: "models" | "datasets" }) {
  return (
    <li className="border-b border-zinc-800/60 last:border-b-0">
      <a
        href={`https://huggingface.co/${kind}/${item.id}`}
        target="_blank"
        rel="noreferrer"
        className="group -mx-4 flex items-center justify-between gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-zinc-900/70 sm:-mx-5 sm:px-5"
      >
        <div className="min-w-0">
          <h3 className="ignore truncate text-[1.05rem] font-medium text-zinc-100 transition-colors group-hover:text-violet-300">
            {item.id}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            更新于 <span className="ignore">{fmt(item.lastModified)}</span>
          </p>
        </div>
        <div className={`${mono} flex shrink-0 gap-5 text-xs`}>
          <span className="text-zinc-500">
            <span className="ignore text-zinc-300">{item.downloads}</span> 下载
          </span>
          <span className="text-zinc-500">
            <span className="ignore text-zinc-300">{item.likes}</span> 赞
          </span>
        </div>
      </a>
    </li>
  );
}

export default function HuggingFace() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [models, setModels] = useState<Item[]>([]);
  const [datasets, setDatasets] = useState<Item[]>([]);
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(`${API}/users/huckops/overview`).then((r) => r.json()),
      fetch(`${API}/models?author=huckops`).then((r) => r.json()),
      fetch(`${API}/datasets?author=huckops`).then((r) => r.json()),
    ])
      .then(([ov, m, d]: [Overview, Item[], Item[]]) => {
        if (cancelled) return;
        setOverview(ov);
        setModels(Array.isArray(m) ? m : []);
        setDatasets(Array.isArray(d) ? d : []);
        setStatus("done");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* 引言 */}
      <section>
        <div className={`${mono} text-xs uppercase tracking-[0.3em] text-violet-400`}>
          Hugging Face
        </div>
        <h1
          className={`${display} mt-4 text-3xl font-bold leading-tight tracking-tight text-zinc-50 sm:text-4xl`}
        >
          这里是我 Hugging Face 上的公开模型和数据集。
        </h1>
        <p className="mt-5 max-w-2xl leading-[1.85] text-zinc-400">
          下面这些资料通过 Hugging Face 公共 API
          实时拉取，过一会儿刷新就会更新。
        </p>
      </section>

      {status === "loading" && (
        <p className={`${mono} mt-16 animate-pulse text-sm text-zinc-500`}>
          加载中…
        </p>
      )}
      {status === "error" && (
        <p className="mt-16 text-zinc-500">
          加载失败，可能是网络或接口跨域限制，请稍后重试。
        </p>
      )}

      {status === "done" && overview && (
        <>
          {/* 个人概览 */}
          <section className="mt-16 flex flex-col gap-6 border-b border-zinc-800/70 pb-8 sm:flex-row sm:items-center">
            <img
              src={avatar(overview)}
              alt={overview.user}
              className="ignore h-20 w-20 rounded-full border border-zinc-700 bg-zinc-900"
            />
            <div>
              <h2 className={`${display} text-2xl font-semibold text-zinc-100`}>
                {overview.fullname}
              </h2>
              <p className={`${mono} mt-0.5 text-sm text-violet-300`}>
                <span className="ignore">@{overview.user}</span>
                {overview.isPro ? " · Pro" : ""}
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                加入于 <span className="ignore">{fmt(overview.createdAt)}</span>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-x-8 gap-y-5 sm:ml-auto">
              <Stat label="模型" value={overview.numModels} />
              <Stat label="数据集" value={overview.numDatasets} />
              <Stat label="Spaces" value={overview.numSpaces} />
              <Stat label="关注者" value={overview.numFollowers} />
              <Stat label="关注中" value={overview.numFollowing} />
              <Stat label="获赞" value={overview.numLikes} />
            </div>
          </section>

          {/* 模型 */}
          <Reveal>
            <section className="mt-16">
              <SectionHeader
                no="01"
                title="模型"
                en={`Models · ${models.length}`}
              />
              {models.length === 0 ? (
                <p className="py-6 text-zinc-500">暂无公开模型。</p>
              ) : (
                <ul>
                  {models.map((m) => (
                    <ItemRow key={m.id} item={m} kind="models" />
                  ))}
                </ul>
              )}
            </section>
          </Reveal>

          {/* 数据集 */}
          <Reveal>
            <section className="mt-16">
              <SectionHeader
                no="02"
                title="数据集"
                en={`Datasets · ${datasets.length}`}
              />
              {datasets.length === 0 ? (
                <p className="py-6 text-zinc-500">暂无公开数据集。</p>
              ) : (
                <ul>
                  {datasets.map((d) => (
                    <ItemRow key={d.id} item={d} kind="datasets" />
                  ))}
                </ul>
              )}
            </section>
          </Reveal>
        </>
      )}
    </div>
  );
}
