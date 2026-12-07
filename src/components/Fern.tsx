// A simple fern frond: one curved stem with pairs of leaflets.
const START = { x: 8, y: 92 }
const CONTROL = { x: 44, y: 72 }
const END = { x: 92, y: 8 }

function pointOnStem(t: number) {
  const a = (1 - t) ** 2
  const b = 2 * (1 - t) * t
  const c = t ** 2
  const dx = 2 * (1 - t) * (CONTROL.x - START.x) + 2 * t * (END.x - CONTROL.x)
  const dy = 2 * (1 - t) * (CONTROL.y - START.y) + 2 * t * (END.y - CONTROL.y)
  return {
    x: a * START.x + b * CONTROL.x + c * END.x,
    y: a * START.y + b * CONTROL.y + c * END.y,
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
  }
}

const leaflets = Array.from({ length: 12 }, (_, i) => {
  const t = 0.12 + i * 0.075
  return { ...pointOnStem(t), length: 30 * (1 - t * 0.8) }
})

export function Fern({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true">
      <path
        d={`M${START.x} ${START.y} Q${CONTROL.x} ${CONTROL.y} ${END.x} ${END.y}`}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {leaflets.map(({ x, y, angle, length }, i) =>
        [-58, 58].map((side) => (
          <path
            key={`${i}${side}`}
            d={`M0 0 Q${length / 2} ${-length * 0.2} ${length} 0 Q${length / 2} ${length * 0.2} 0 0`}
            transform={`translate(${x} ${y}) rotate(${angle + side})`}
          />
        )),
      )}
    </svg>
  )
}
