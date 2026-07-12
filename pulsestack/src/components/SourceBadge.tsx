import { SourceId } from "@/lib/types";

const SOURCE_META: Record<SourceId, { label: string; mark: string; className: string }> = {
  github: { label: "GitHub", mark: "GH", className: "bg-ash-700/40 text-ash-100 border-ash-500/40" },
  hackernews: { label: "Hacker News", mark: "HN", className: "bg-signal-amber/10 text-signal-amber border-signal-amber/40" },
  reddit: { label: "Reddit", mark: "RD", className: "bg-orange-500/10 text-orange-400 border-orange-500/30" },
  stackoverflow: { label: "Stack Overflow", mark: "SO", className: "bg-signal-cyan/10 text-signal-cyan border-signal-cyan/40" },
};

export function SourceBadge({ source, className = "" }: { source: SourceId; className?: string }) {
  const meta = SOURCE_META[source];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${meta.className} ${className}`}
      title={meta.label}
    >
      {meta.mark}
    </span>
  );
}

export { SOURCE_META };
