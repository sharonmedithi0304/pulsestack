"use client";

import { SourceId } from "@/lib/types";
import { SOURCE_META } from "./SourceBadge";

const ALL: SourceId[] = ["github", "hackernews", "reddit", "stackoverflow"];

export function SourceFilter({ active, onChange }: {
  active: Set<SourceId>;
  onChange: (next: Set<SourceId>) => void;
}) {
  function toggle(id: SourceId) {
    const next = new Set(active);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChange(next.size === 0 ? new Set(ALL) : next);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {ALL.map((id) => {
        const on = active.has(id);
        return (
          <button
            key={id}
            onClick={() => toggle(id)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
              on
                ? "border-signal-amber/50 bg-signal-amber/10 text-signal-amber"
                : "border-ink-600 text-ash-700 hover:text-ash-500"
            }`}
          >
            {SOURCE_META[id].label}
          </button>
        );
      })}
    </div>
  );
}
