export function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      <div className="relative h-1 w-full overflow-hidden rounded-full bg-ink-700">
        <div className="absolute inset-y-0 w-1/3 rounded-full bg-signal-amber animate-sweep" />
      </div>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-24 animate-pulse rounded-lg border border-ink-600 bg-ink-800/40" />
      ))}
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="radar-grid flex flex-col items-center justify-center rounded-xl border border-dashed border-ink-600 py-20 text-center">
      <div className="mb-3 font-mono text-3xl text-ash-700">◎</div>
      <p className="font-display text-lg text-ash-300">No signal yet</p>
      <p className="mt-1 max-w-sm text-sm text-ash-500">
        Search a technology above and PulseStack will scan GitHub, Hacker News, Reddit, and
        Stack Overflow for what&apos;s actually moving right now.
      </p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6 text-center">
      <p className="font-display text-red-400">Scan failed</p>
      <p className="mt-1 text-sm text-ash-500">{message}</p>
    </div>
  );
}
