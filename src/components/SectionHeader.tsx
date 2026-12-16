import { display, mono } from "../theme";

/** 统一的区块标题：编号 + 标题 + 英文小字 + 渐隐分隔线 */
export default function SectionHeader({
  no,
  title,
  en,
}: {
  no: string;
  title: string;
  en?: string;
}) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <span className={`${mono} text-xs font-medium text-violet-400`}>
        {no}
      </span>
      <h2
        className={`${display} text-2xl font-semibold tracking-tight text-zinc-100`}
      >
        {title}
      </h2>
      {en && (
        <span
          className={`${mono} hidden text-[0.65rem] uppercase tracking-[0.3em] text-zinc-600 sm:inline`}
        >
          {en}
        </span>
      )}
      <span className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
    </div>
  );
}
