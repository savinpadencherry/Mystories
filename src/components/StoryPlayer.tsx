import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Story } from '../types'

const key = (id: string) => `mystories:${id}:chapter`

/** Shows a story one chapter at a time, with progress at the top and Back/Next at the bottom. */
export function StoryPlayer({ story, onExit }: { story: Story; onExit: () => void }) {
  const [i, setI] = useState(() => {
    try { return Math.min(Number(localStorage.getItem(key(story.id))) || 0, story.chapters.length - 1) } catch { return 0 }
  })
  const n = story.chapters.length
  const ch = story.chapters[i]

  useEffect(() => {
    try { localStorage.setItem(key(story.id), String(i)) } catch { /* storage may be blocked */ }
    window.scrollTo({ top: 0 })
  }, [i, story.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setI(v => Math.min(n - 1, v + 1))
      if (e.key === 'ArrowLeft') setI(v => Math.max(0, v - 1))
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [n])

  return (
    <div className="player">
      <style>{`
        .player { min-height: 100%; }
        .ptop { position: sticky; top: 0; z-index: 10; background: rgba(10,16,21,.92); backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line); padding: 10px max(4vw,16px); }
        .ptop .in { max-width: 760px; margin: 0 auto; display: flex; align-items: center; gap: 12px; }
        .ptop .home { background: none; border: 0; font-family: var(--serif); font-size: 20px; padding: 6px 0; min-height: 44px; }
        .dots { flex: 1; display: flex; gap: 4px; }
        .dots button { flex: 1; height: 6px; border: 0; padding: 0; border-radius: 3px; background: rgba(159,179,186,.25); }
        .dots button.done { background: var(--fog); } .dots button.cur { background: var(--lamp); }
        .ptop .cnt { font-size: 13px; font-weight: 700; color: var(--fog); white-space: nowrap; }
        .pmain { max-width: 760px; margin: 0 auto; padding: 18px max(4vw,16px) 120px; }
        .pnav { position: fixed; left: 0; right: 0; bottom: 0; z-index: 10; background: rgba(10,16,21,.94); backdrop-filter: blur(8px);
          border-top: 1px solid var(--line); padding: 10px max(4vw,16px) calc(10px + env(safe-area-inset-bottom,0px)); }
        .pnav .in { max-width: 760px; margin: 0 auto; display: flex; justify-content: space-between; gap: 10px; }
        .pnav .btn { min-width: 128px; }
      `}</style>
      <div className="ptop"><div className="in">
        <button className="home" onClick={onExit} aria-label="Back to all cases">Mystories</button>
        <div className="dots">
          {story.chapters.map((c, j) => (
            <button key={c.id} aria-label={`Chapter ${j + 1}`} className={j < i ? 'done' : j === i ? 'cur' : ''} onClick={() => setI(j)} />
          ))}
        </div>
        <span className="cnt">{i + 1} / {n}</span>
      </div></div>

      <main className="pmain">
        <AnimatePresence mode="wait">
          <motion.section key={ch.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}>
            <div className="kicker">{ch.kicker}</div>
            <ch.Scene />
          </motion.section>
        </AnimatePresence>
      </main>

      <div className="pnav"><div className="in">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
        {i < n - 1
          ? <button className="btn solid" onClick={() => setI(i + 1)}>Next</button>
          : <button className="btn solid" onClick={() => { setI(0); onExit() }}>Close the case</button>}
      </div></div>
    </div>
  )
}
