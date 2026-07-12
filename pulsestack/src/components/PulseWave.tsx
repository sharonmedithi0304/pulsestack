"use client";

/**
 * The signature visual element of PulseStack: an oscilloscope-style
 * waveform whose amplitude and frequency are derived directly from the
 * signal's Pulse Score. High score = tall, tight, fast-looking wave.
 * Low score = flat, slow line. It's a real encoding of the number, not
 * a decorative sparkline — glance at the shape and you know the strength
 * before reading the digits.
 */
export function PulseWave({ score, color = "#FFB454" }: { score: number; color?: string }) {
  const amplitude = 3 + (score / 100) * 11; // 3 - 14
  const frequency = 2 + (score / 100) * 4; // wave count across the width
  const width = 120;
  const height = 32;
  const midY = height / 2;
  const points = 48;

  let d = `M 0 ${midY}`;
  for (let i = 1; i <= points; i++) {
    const x = (i / points) * width;
    const angle = (i / points) * Math.PI * 2 * frequency;
    const y = midY + Math.sin(angle) * amplitude * Math.exp(-i / (points * 1.4));
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path d={d} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" opacity={0.9} />
      <circle cx={0} cy={midY} r={2} fill={color} className="animate-blip" />
    </svg>
  );
}
