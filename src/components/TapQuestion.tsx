import { useState } from 'react'
import { motion } from 'motion/react'

type Props = { q: string; options: string[]; answer: number; explain: string }

/** A question the reader answers by tapping. Wrong taps shake; the right one explains. */
export function TapQuestion({ q, options, answer, explain }: Props) {
  const [picked, setPicked] = useState<number[]>([])
  const solved = picked.includes(answer)
  const last = picked[picked.length - 1]
  return (
    <div className="tq">
      <style>{`
        .tq { margin-top: 18px; border: 1.5px solid var(--lamp); border-radius: 18px; padding: 16px; background: rgba(243,195,91,.05); }
        .tq b.q { display: block; font-size: 18px; margin-bottom: 8px; }
        .tq .o { display: block; width: 100%; text-align: left; margin-top: 8px; padding: 12px 14px; min-height: 48px;
          border-radius: 12px; border: 1.5px solid var(--line); background: var(--deep); font-weight: 600; font-size: 16px; line-height: 1.35; }
        .tq .o.right { border-color: var(--true); background: rgba(143,208,166,.12); }
        .tq .o.wrong { border-color: var(--myth); color: var(--myth); }
        .tq .fb { margin-top: 10px; font-weight: 600; }
      `}</style>
      <b className="q">{q}</b>
      {options.map((o, i) => {
        const cls = solved && i === answer ? 'right' : picked.includes(i) && i !== answer ? 'wrong' : ''
        return (
          <motion.button key={o} className={`o ${cls}`} whileTap={{ scale: 0.98 }}
            animate={last === i && i !== answer && !solved ? { x: [0, -6, 6, 0] } : {}}
            onClick={() => !solved && setPicked(p => [...p, i])}>
            {o}
          </motion.button>
        )
      })}
      {picked.length > 0 && (
        <motion.p className="fb" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          style={{ color: solved ? 'var(--true)' : 'var(--myth)' }}>
          {solved ? `Yes. ${explain}` : 'Not quite. Look at the evidence again.'}
        </motion.p>
      )}
    </div>
  )
}
