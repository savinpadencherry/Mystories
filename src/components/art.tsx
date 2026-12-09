/* Shared drawing pieces for sea stories. All sizes are in the parent SVG's viewBox units. */

type WavesProps = { y: number; width: number; color: string; amp?: number; speed?: number; opacity?: number }

/** A band of sea that rolls sideways forever. */
export function Waves({ y, width, color, amp = 6, speed = 9, opacity = 1 }: WavesProps) {
  const len = width + 400
  let d = `M0 ${y}`
  for (let x = 0; x <= len; x += 50) d += ` q25 ${-amp} 50 0`
  d += ` V${y + 400} H0 Z`
  return (
    <path d={d} fill={color} opacity={opacity}
      style={{ animation: `drift ${speed}s linear infinite` }} />
  )
}

type LighthouseProps = { x: number; base: number; h: number; lit: 'on' | 'off' | 'flicker' }

/** A white tower on a rock with a lantern. When lit, two beams sweep to imitate the turning lens. */
export function Lighthouse({ x, base, h, lit }: LighthouseProps) {
  const w = h * 0.2
  const top = base - h
  const lampY = top - h * 0.09
  const beamLen = h * 4
  return (
    <g>
      <style>{`
        @keyframes beamR { 0%,100% { transform: scaleX(.05); opacity: 0 } 25% { transform: scaleX(1); opacity: .85 } 50% { transform: scaleX(.05); opacity: 0 } }
        @keyframes beamL { 0%,100% { transform: scaleX(.05); opacity: 0 } 75% { transform: scaleX(1); opacity: .85 } 50% { transform: scaleX(.05); opacity: 0 } }
        @keyframes flick { 0%,100% { opacity: 1 } 8% { opacity: .1 } 12% { opacity: .9 } 30% { opacity: .2 } 34% { opacity: 1 } 60% { opacity: .05 } 64% { opacity: .7 } 90% { opacity: 0 } }
      `}</style>
      {lit !== 'off' && (
        <g style={lit === 'flicker' ? { animation: 'flick 2.2s steps(1) forwards' } : undefined}>
          <polygon points={`${x},${lampY - 4} ${x + beamLen},${lampY - beamLen * 0.16} ${x + beamLen},${lampY + beamLen * 0.16} ${x},${lampY + 4}`}
            fill="url(#beamGrad)" style={{ transformOrigin: `${x}px ${lampY}px`, animation: 'beamR 6s ease-in-out infinite' }} />
          <polygon points={`${x},${lampY - 4} ${x - beamLen},${lampY - beamLen * 0.16} ${x - beamLen},${lampY + beamLen * 0.16} ${x},${lampY + 4}`}
            fill="url(#beamGradL)" style={{ transformOrigin: `${x}px ${lampY}px`, animation: 'beamL 6s ease-in-out infinite' }} />
          <circle cx={x} cy={lampY} r={h * 0.16} fill="url(#halo)" />
        </g>
      )}
      <defs>
        <linearGradient id="beamGrad" x1="0" x2="1"><stop offset="0" stopColor="#f3c35b" stopOpacity=".9" /><stop offset="1" stopColor="#f3c35b" stopOpacity="0" /></linearGradient>
        <linearGradient id="beamGradL" x1="1" x2="0"><stop offset="0" stopColor="#f3c35b" stopOpacity=".9" /><stop offset="1" stopColor="#f3c35b" stopOpacity="0" /></linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" /><stop offset="1" stopColor="#f3c35b" stopOpacity="0" /></radialGradient>
      </defs>
      {/* tower */}
      <path d={`M${x - w * 0.62} ${base} L${x - w * 0.42} ${top} H${x + w * 0.42} L${x + w * 0.62} ${base} Z`} fill="#dfe7ea" />
      <path d={`M${x + w * 0.05} ${base} L${x + w * 0.1} ${top} H${x + w * 0.42} L${x + w * 0.62} ${base} Z`} fill="#b7c5ca" />
      <rect x={x - w * 0.55} y={top - 3} width={w * 1.1} height={5} fill="#2a3a41" />
      {/* lantern */}
      <rect x={x - w * 0.34} y={lampY - h * 0.06} width={w * 0.68} height={h * 0.11} rx={2}
        fill={lit === 'off' ? '#26343b' : '#ffe08a'} stroke="#2a3a41" strokeWidth={2.5}
        style={lit === 'flicker' ? { animation: 'flick 2.2s steps(1) forwards' } : undefined} />
      <path d={`M${x - w * 0.4} ${lampY - h * 0.06} Q${x} ${lampY - h * 0.17} ${x + w * 0.4} ${lampY - h * 0.06} Z`} fill="#2a3a41" />
    </g>
  )
}

/** Dark rock island silhouette with a flat top. */
export function Rock({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <path d={`M${x - w / 2} ${y + h} L${x - w * 0.42} ${y + h * 0.35} Q${x - w * 0.3} ${y} ${x} ${y} Q${x + w * 0.32} ${y} ${x + w * 0.4} ${y + h * 0.3} L${x + w / 2} ${y + h} Z`} fill="#0d171c" />
      <path d={`M${x} ${y} Q${x + w * 0.32} ${y} ${x + w * 0.4} ${y + h * 0.3} L${x + w / 2} ${y + h} H${x + w * 0.12} Z`} fill="#122027" />
      <path d={`M${x - w * 0.34} ${y + h * 0.12} Q${x} ${y - h * 0.05} ${x + w * 0.3} ${y + h * 0.1}`} stroke="#3c5a46" strokeWidth={4} fill="none" opacity=".7" />
    </g>
  )
}
