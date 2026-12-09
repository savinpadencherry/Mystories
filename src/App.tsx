import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { STORIES } from './stories'
import { StoryPlayer } from './components/StoryPlayer'
import { Lighthouse, Rock, Waves } from './components/art'

const fromHash = () => STORIES.find(s => s.status === 'ready' && `#${s.id}` === location.hash) ?? null

export default function App() {
  const [story, setStory] = useState(fromHash)
  useEffect(() => {
    const on = () => setStory(fromHash())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const open = (id: string) => { location.hash = id }
  const exit = () => { history.pushState(null, '', location.pathname + location.search); setStory(null) }

  if (story) return <StoryPlayer story={story} onExit={exit} />
  return <Library onOpen={open} />
}

function Library({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '28px max(4vw,16px) 60px' }}>
      <style>{`
        .case { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.1fr); gap: 0; border-radius: 22px; overflow: hidden;
          border: 1px solid var(--line); background: var(--deep); text-align: left; padding: 0; width: 100%; }
        .case .txt { padding: 20px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }
        .case svg { width: 100%; height: 100%; min-height: 200px; display: block; }
        .case.soon { opacity: .6; cursor: default; }
        @media (max-width: 600px) { .case { grid-template-columns: 1fr; } .case svg { min-height: 180px; } }
      `}</style>
      <h1 style={{ fontSize: 'clamp(44px,10vw,68px)' }}>Mystories</h1>
      <p className="lede" style={{ marginBottom: 22 }}>Real mysteries. You investigate.</p>
      <div style={{ display: 'grid', gap: 16 }}>
        {STORIES.map((s, k) => {
          const ready = s.status === 'ready'
          return (
            <motion.button key={s.id} className={`case${ready ? '' : ' soon'}`} disabled={!ready} onClick={() => onOpen(s.id)}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: ready ? 1 : 0.6, y: 0 }} transition={{ delay: k * 0.12 }}
              whileHover={ready ? { y: -3 } : undefined}>
              {s.id === 'flannan-isles' ? <CoverFlannan /> : <CoverSnow />}
              <div className="txt">
                <span className="kicker">{s.year} · {s.place}</span>
                <h2 style={{ fontSize: 30 }}>{s.title}</h2>
                <p style={{ color: 'var(--mist)', margin: 0 }}>{s.tagline}</p>
                <span style={{ marginTop: 8, fontWeight: 700, color: ready ? 'var(--lamp)' : 'var(--fog)' }}>
                  {ready ? `Open the case · ${s.chapters.length} chapters` : 'Next case, coming soon'}
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function CoverFlannan() {
  return (
    <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="220" fill="#08100f" />
      <rect width="300" height="220" fill="url(#cvg)" />
      <defs><linearGradient id="cvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05090c" /><stop offset="1" stopColor="#1b313a" /></linearGradient></defs>
      <Rock x={150} y={132} w={140} h={60} />
      <Lighthouse x={156} base={134} h={66} lit="off" />
      <Waves y={180} width={300} color="#15313b" amp={4} speed={10} />
      <Waves y={196} width={300} color="#0a1a20" amp={5} speed={6} />
    </svg>
  )
}

function CoverSnow() {
  const steps = Array.from({ length: 9 }, (_, k) => [40 + k * 26, 170 - k * 12 + (k % 2) * 8])
  return (
    <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="220" fill="#1b2328" />
      <rect y="120" width="300" height="100" fill="#cfd8dc" />
      <path d="M190 120 V80 L230 56 L270 80 V120 Z" fill="#11181c" />
      {steps.map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="5" ry="3" fill="#8a989e" />)}
    </svg>
  )
}
