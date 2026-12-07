/**
 * The path of one koru curl. It starts at the outer end of the curl, at "startAngle" (degrees, clockwise
 * from the right), and turns to the centre. A positive "turns" value turns clockwise.
 */
function curl(cx: number, cy: number, radius: number, startAngle: number, turns: number): string {
  const steps = 48
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const angle = ((startAngle + t * turns * 360) * Math.PI) / 180
    const r = radius * (1 - 0.76 * t)
    return `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`
  })
  return `L ${points.join(' L ')}`
}

/** A decorative koru pattern from the client mockup: two curls under a band that sweeps up to the right. */
export function Koru({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      aria-hidden="true"
    >
      {/* A faint band that runs under the last shortcut. */}
      <path d="M-300 112 C -200 78 -90 78 10 112" strokeWidth="12" opacity="0.18" />
      {/* The band that sweeps from the bottom left to the top right. */}
      <path d="M-10 112 C 90 104 130 22 222 4 C 256 -3 286 2 310 12" strokeWidth="15" opacity="0.5" />
      {/* The small curl. Its stem comes from the bottom left. */}
      <path d={`M60 114 C 104 110 129 100 129 74 ${curl(150, 74, 21, 180, 1.5)}`} strokeWidth="7.5" opacity="0.6" />
      {/* The large curl. Its stem comes from the right edge. */}
      <path d={`M312 42 C 284 28 254 23 226 23 ${curl(226, 50, 27, 270, -1.5)}`} strokeWidth="9.5" opacity="0.6" />
    </svg>
  )
}
