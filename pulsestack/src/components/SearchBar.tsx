"use client";

import { FormEvent, useState } from "react";

const EXAMPLES = ["Bun", "React Server Components", "Rust", "Zig", "shadcn/ui"];

export function SearchBar({ onSearch, loading }: { onSearch: (q: string) => void; loading: boolean }) {
  const [value, setValue] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="relative flex items-center rounded-xl border border-ink-600 bg-ink-800/80 px-4 py-3.5 shadow-lg shadow-black/20 transition-colors focus-within:border-signal-amber/60">
        <span className="mr-3 font-mono text-signal-amber">›</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search a language, library, or tool — e.g. Bun, Zig, shadcn/ui"
          className="flex-1 bg-transparent font-display text-lg text-ash-100 placeholder:text-ash-700 focus:outline-none"
          autoFocus
        />
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="ml-3 rounded-lg bg-signal-amber px-4 py-2 font-display text-sm font-semibold text-ink-950 transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          {loading ? "Scanning…" : "Scan"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ash-500">
        <span className="font-mono uppercase tracking-wider text-ash-700">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setValue(ex);
              onSearch(ex);
            }}
            className="rounded-full border border-ink-600 px-2.5 py-1 font-mono transition-colors hover:border-signal-cyan/50 hover:text-signal-cyan"
          >
            {ex}
          </button>
        ))}
      </div>
    </form>
  );
}
