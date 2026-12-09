import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Lighthouse, Rock, Waves } from '../../components/art'
import { TapQuestion } from '../../components/TapQuestion'

/* Seeded random so the stars land in the same place every time. */
const rand = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647
const STARS = (() => { const r = rand(11); return Array.from({ length: 60 }, () => [r() * 400, r() * 150, r() * 1.2 + 0.3]) })()

function NightSky({ w = 400, h = 300 }: { w?: number; h?: number }) {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05090c" /><stop offset=".7" stopColor="#0f1d24" /><stop offset="1" stopColor="#1b313a" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill="url(#sky)" />
      {STARS.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#c9d6da" opacity={0.25 + (k % 5) * 0.1} />)}
    </>
  )
}

/* ---------- 1. Cold open ---------- */
export function ColdOpen() {
  const [lit, setLit] = useState<'on' | 'flicker' | 'off'>('on')
  const [run, setRun] = useState(0)
  useEffect(() => {
    setLit('on')
    const a = setTimeout(() => setLit('flicker'), 3200)
    const b = setTimeout(() => setLit('off'), 5400)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [run])
  return (
    <div>
      <h1 className="title">The Keepers of Flannan Isle</h1>
      <p className="lede">15 December 1900, near midnight. A steamer called the <i>Archtor</i> passes a brand-new lighthouse, 20 miles off the coast of Scotland.</p>
      <svg className="scene" viewBox="0 0 400 300" role="img" aria-label="A steamer passes a lighthouse at night as its light goes out">
        <NightSky />
        <rect y="140" width="400" height="40" fill="#9fb3ba" opacity=".06" />
        <Rock x={290} y={190} w={150} h={70} />
        <Lighthouse x={300} base={192} h={70} lit={lit} />
        <motion.g key={run} initial={{ x: -120 }} animate={{ x: 300 }} transition={{ duration: 16, ease: 'linear' }}>
          <path d="M20 236 h86 l-10 14 h-68 Z" fill="#05090c" />
          <rect x="48" y="222" width="30" height="14" fill="#05090c" /><rect x="58" y="206" width="8" height="18" fill="#05090c" />
          {[34, 48, 62, 76, 90].map(px => <circle key={px} cx={px} cy={242} r={1.6} fill="#f3c35b" opacity=".8" />)}
        </motion.g>
        <Waves y={250} width={400} color="#15313b" amp={5} speed={11} />
        <Waves y={264} width={400} color="#0f252d" amp={7} speed={7} />
        <Waves y={282} width={400} color="#0a1a20" amp={6} speed={5} />
      </svg>
      <AnimatePresence>
        {lit === 'off' && (
          <motion.p key="out" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
            style={{ fontFamily: 'var(--serif)', fontSize: 30, margin: '14px 0 4px' }}>
            The light is out.
          </motion.p>
        )}
      </AnimatePresence>
      <p className="mute">Three men lived on that rock. In this case you'll find out what happened to them, and which parts of the famous story are true.</p>
      <button className="btn" style={{ marginTop: 8 }} onClick={() => setRun(r => r + 1)}>Watch again</button>
    </div>
  )
}

/* ---------- 2. The rock and the men ---------- */
const MEN = [
  { name: 'James Ducat', role: 'Principal keeper', back: 'In charge. Joined the lighthouse service in 1878. A wife and four children at home.' },
  { name: 'Thomas Marshall', role: 'Assistant keeper', back: 'A former seaman. Joined in 1896. Unmarried.' },
  { name: 'Donald McArthur', role: '"Occasional" keeper', back: 'A stand-in, covering for keeper William Ross, who was off sick. A wife and two children.' },
  { name: 'Joseph Moore', role: 'Keeper on shore leave', back: 'The fourth man, resting on Lewis. He is the one who will go back and find out.' },
]
export function TheRock() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div>
      <h2 className="title">A rock at the edge of the Atlantic</h2>
      <svg className="scene" viewBox="0 0 400 210" role="img" aria-label="Map: the Flannan Isles lie 20 miles west of the Isle of Lewis">
        <rect width="400" height="210" fill="#0f1d24" />
        <path d="M300 20 Q340 30 360 60 Q380 100 370 140 Q360 175 330 195 L400 210 L400 0 L310 0 Z" fill="#22343b" />
        <text x="360" y="110" textAnchor="middle" fill="#c9d6da" fontSize="13" fontWeight="700">Lewis</text>
        <text x="360" y="126" textAnchor="middle" fill="#9fb3ba" fontSize="10">Scotland</text>
        {[[70, 96, 9], [58, 110, 5], [86, 112, 4], [52, 92, 3], [92, 92, 3], [74, 124, 3], [40, 104, 2.5]].map(([x, y, r], k) =>
          <circle key={k} cx={x} cy={y} r={r} fill={k === 0 ? '#c9d6da' : '#6f8790'} />)}
        <text x="70" y="148" textAnchor="middle" fill="#c9d6da" fontSize="12" fontWeight="700">Flannan Isles</text>
        <text x="70" y="163" textAnchor="middle" fill="#9fb3ba" fontSize="10">"the Seven Hunters"</text>
        <motion.path d="M100 100 H300" stroke="#f3c35b" strokeWidth="2" strokeDasharray="6 6" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        <text x="200" y="88" textAnchor="middle" fill="#f3c35b" fontSize="13" fontWeight="700">20 miles of open sea</text>
        <text x="70" y="70" textAnchor="middle" fill="#9fb3ba" fontSize="10">Eilean Mòr ↓</text>
      </svg>
      <p className="lede">The lighthouse stood on Eilean Mòr, the biggest of the islands. It had been shining for only one year. Two landings, east and west, sat at the bottom of steep cliffs.</p>
      <p className="mute" style={{ marginTop: 14 }}>Four keepers worked it in turns: three on the rock, one on shore. Tap each man.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10, marginTop: 8 }}>
        {MEN.map((m, k) => (
          <motion.button key={m.name} onClick={() => setOpen(open === k ? null : k)} whileTap={{ scale: 0.97 }} layout
            style={{ textAlign: 'left', padding: 14, borderRadius: 16, minHeight: 150, background: open === k ? '#1a2a31' : 'var(--deep)',
              border: `1.5px solid ${k === 3 ? 'var(--lamp)' : 'var(--line)'}` }}>
            <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
              <circle cx="20" cy="13" r="8" fill={k === 3 ? '#f3c35b' : '#9fb3ba'} /><path d="M6 40 Q6 24 20 24 T34 40Z" fill={k === 3 ? '#f3c35b' : '#9fb3ba'} />
            </svg>
            <b style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400 }}>{m.name}</b>
            <span className="mute" style={{ fontSize: 14 }}>{m.role}</span>
            <AnimatePresence>{open === k && (
              <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                style={{ display: 'block', marginTop: 8, fontSize: 15, color: 'var(--mist)' }}>{m.back}</motion.span>
            )}</AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

/* ---------- 3. Eleven dark nights ---------- */
const DAYS: Record<number, string> = {
  15: 'Around midnight the Archtor sees that the light is out. Nobody passes the news on yet.',
  16: 'Dark again. Nobody on shore knows.',
  17: 'Dark again.',
  18: 'The Archtor docks at Leith and reports the dark light.',
  19: 'Dark again.',
  20: 'The relief ship Hesperus is due to sail. Bad weather keeps it in port.',
  21: 'Storms. Nobody can reach the island.',
  22: 'Still too rough to land.',
  23: 'Still too rough to land.',
  24: 'Christmas Eve. Still dark.',
  25: 'Christmas Day. Still dark.',
  26: 'Noon. The Hesperus finally reaches the island.',
}
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function DarkNights() {
  const [d, setD] = useState(15)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    if (!play) return
    const t = setInterval(() => setD(v => { if (v >= 26) { setPlay(false); return v } return v + 1 }), 1100)
    return () => clearInterval(t)
  }, [play])
  const nights = Math.min(d, 25) - 14
  const wd = WEEK[(6 + d - 15) % 7] // 15 Dec 1900 was a Saturday
  return (
    <div>
      <h2 className="title">Eleven dark nights</h2>
      <p className="lede">Drag through the days. Nobody reaches the rock until Boxing Day.</p>
      <svg className="scene" viewBox="0 0 400 170" role="img" aria-label="The dark lighthouse; the relief ship approaches on the last day" style={{ marginTop: 10 }}>
        <NightSky w={400} h={170} />
        <Rock x={290} y={92} w={130} h={56} />
        <Lighthouse x={296} base={94} h={56} lit={d >= 26 ? 'on' : 'off'} />
        <motion.g animate={{ x: d >= 26 ? 120 : d >= 20 ? -40 : -140, opacity: d >= 20 ? 1 : 0 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
          <path d="M20 132 h70 l-9 12 h-54 Z" fill="#05090c" /><rect x="44" y="118" width="24" height="14" fill="#05090c" /><rect x="52" y="104" width="7" height="16" fill="#05090c" />
        </motion.g>
        {d >= 20 && d < 26 && Array.from({ length: 40 }, (_, k) => (
          <path key={k} d={`M${(k * 37) % 400} ${(k * 53) % 150} l-6 14`} stroke="#9fb3ba" strokeWidth="1" opacity=".35"
            style={{ animation: `drift ${1 + (k % 3) * 0.3}s linear infinite` }} />
        ))}
        <Waves y={140} width={400} color="#15313b" amp={d >= 20 && d < 26 ? 9 : 5} speed={d >= 20 && d < 26 ? 4 : 10} />
        <Waves y={152} width={400} color="#0a1a20" amp={6} speed={6} />
      </svg>
      <div className="panel" style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,6vw,38px)' }}>{wd} {d} December</span>
          <span style={{ color: 'var(--lamp)', fontWeight: 800, fontSize: 18 }}>{nights} {nights === 1 ? 'night' : 'nights'} dark</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0,1fr))', gap: 4, margin: '14px 0 8px' }}>
          {Array.from({ length: 12 }, (_, k) => 15 + k).map(day => (
            <motion.div key={day} animate={{ backgroundColor: day <= d ? (day === 26 ? '#f3c35b' : '#05090c') : '#1f4652', scale: day === d ? 1.08 : 1 }}
              style={{ height: 44, borderRadius: 6, border: '1px solid var(--line)', display: 'grid', placeItems: 'center',
                fontSize: 11, fontWeight: 700, color: day === 26 && day <= d ? '#1a1406' : '#9fb3ba' }}>{day}</motion.div>
          ))}
        </div>
        <input type="range" min={15} max={26} value={d} onChange={e => { setPlay(false); setD(+e.target.value) }}
          aria-label="Day in December 1900" style={{ width: '100%', accentColor: '#f3c35b', height: 40 }} />
        <AnimatePresence mode="wait">
          <motion.p key={d} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
            style={{ fontSize: 18, fontWeight: 600, minHeight: 56 }}>{DAYS[d]}</motion.p>
        </AnimatePresence>
        <button className="btn" onClick={() => { if (d >= 26) setD(15); setPlay(p => !p) }}>{play ? 'Pause' : 'Play the days'}</button>
      </div>
    </div>
  )
}

/* ---------- 4. Moore searches the lighthouse ---------- */
const CLUES = [
  { id: 'flag', x: 362, y: 70, label: 'Flagpole', text: 'No flag on the pole. No supply boxes on the landing. Nobody waiting. A whistle and a flare get no answer.' },
  { id: 'gate', x: 200, y: 214, label: 'Gate', text: 'The gate is shut. The main door is shut.' },
  { id: 'kitchen', x: 70, y: 178, label: 'Kitchen', text: 'The kitchen is clean and tidied. Moore thinks it was after a meal.' },
  { id: 'clock', x: 70, y: 140, label: 'Clock', text: 'The clock has stopped. Nobody has wound it for days.' },
  { id: 'beds', x: 140, y: 182, label: 'Bedroom', text: 'The beds are unmade.' },
  { id: 'coats', x: 214, y: 146, label: 'Coat pegs', text: 'Two sets of oilskins and sea boots are gone. One set still hangs on its peg.' },
  { id: 'log', x: 230, y: 190, label: 'Log', text: 'The logbook stops on 13 December. Notes for the 14th and the 15th are chalked on a slate.' },
  { id: 'lamp', x: 310, y: 30, label: 'Lamp', text: 'The lamp is cleaned, filled and trimmed. Ready to light. Nobody lit it.' },
]
export function TheSearch() {
  const [found, setFound] = useState<string[]>([])
  const [last, setLast] = useState<string | null>(null)
  const tap = (id: string) => { setLast(id); setFound(f => f.includes(id) ? f : [...f, id]) }
  const cur = CLUES.find(c => c.id === last)
  return (
    <div>
      <h2 className="title">You are Joseph Moore</h2>
      <p className="lede">26 December. You climb the steps alone. Search the lighthouse: tap every glowing spot.</p>
      <svg className="scene" viewBox="0 0 400 250" role="img" aria-label="Cut-away drawing of the lighthouse and keepers' house with clues to tap" style={{ marginTop: 10 }}>
        <rect width="400" height="250" fill="#0f1b22" />
        <rect y="222" width="400" height="28" fill="#17262d" />
        {/* compound wall */}
        <path d="M18 222 V200 H190 M210 200 H382 V222" stroke="#3a5059" strokeWidth="4" fill="none" />
        {/* house */}
        <path d="M30 222 V122 L140 96 L258 122 V222 Z" fill="#1c2c33" stroke="#4d6670" strokeWidth="2" />
        <path d="M106 128 V222 M176 128 V222" stroke="#4d6670" strokeWidth="2" />
        <text x="68" y="122" textAnchor="middle" fill="#9fb3ba" fontSize="10" fontWeight="700">Kitchen</text>
        <text x="141" y="122" textAnchor="middle" fill="#9fb3ba" fontSize="10" fontWeight="700">Beds</text>
        <text x="217" y="122" textAnchor="middle" fill="#9fb3ba" fontSize="10" fontWeight="700">Store</text>
        <rect x="120" y="190" width="44" height="14" rx="2" fill="#2a3d45" /><rect x="52" y="186" width="34" height="8" fill="#2a3d45" />
        <circle cx="70" cy="140" r="9" fill="none" stroke="#6f8790" strokeWidth="2" />
        <path d="M200 136 v22 M214 136 v22" stroke="#6f8790" strokeWidth="3" />
        <path d="M222 140 h14 v18 h-14z" fill={found.includes('coats') ? '#f3c35b' : '#6f8790'} opacity=".8" />
        {/* tower */}
        <path d="M294 222 L300 46 H320 L326 222 Z" fill="#dfe7ea" opacity=".9" />
        <rect x="298" y="22" width="24" height="20" rx="2" fill={found.includes('lamp') ? '#ffe08a' : '#26343b'} stroke="#4d6670" strokeWidth="2" />
        <path d="M296 22 Q310 8 324 22 Z" fill="#4d6670" />
        {/* flagpole */}
        <path d="M362 222 V60" stroke="#9fb3ba" strokeWidth="2.5" />
        <rect x="186" y="200" width="28" height="22" fill="none" stroke="#9fb3ba" strokeWidth="2" strokeDasharray="3 3" />
        {CLUES.map(c => {
          const done = found.includes(c.id)
          return (
            <g key={c.id} onClick={() => tap(c.id)} style={{ cursor: 'pointer' }} role="button" aria-label={c.label} tabIndex={0}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && tap(c.id)}>
              <circle cx={c.x} cy={c.y} r="18" fill="transparent" />
              <circle cx={c.x} cy={c.y} r="8" fill={done ? '#f3c35b' : 'none'} stroke="#f3c35b" strokeWidth="2.5"
                style={done ? undefined : { animation: 'pulse 1.6s ease-in-out infinite', transformOrigin: `${c.x}px ${c.y}px` }} />
            </g>
          )
        })}
      </svg>
      <div className="panel" style={{ marginTop: 10, minHeight: 92, background: '#e8e1cf', color: '#2a2418', borderColor: 'transparent' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 13 }}>
          <span>Moore's notes</span><span>{found.length} / {CLUES.length} clues</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={last ?? 'none'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ fontFamily: 'var(--serif)', fontSize: 21, lineHeight: 1.3 }}>
            {cur ? cur.text : 'Tap a glowing circle to look closer.'}
          </motion.p>
        </AnimatePresence>
      </div>
      {found.length === CLUES.length && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <TapQuestion q="What do the coats tell you?"
            options={['All three walked out together, calmly', 'Two went out dressed for the sea. The third ran out after them without his coat', 'They left the island on a passing boat']}
            answer={1}
            explain="Superintendent Muirhead came to the same conclusion. Ducat and Marshall went out in oilskins and sea boots, worn only for going down to the landings. McArthur left in his shirtsleeves." />
        </motion.div>
      )}
    </div>
  )
}

/* ---------- 5. The west landing ---------- */
const PX = 1.2 // pixels per foot
const MARKS = [
  { ft: 108, x: 258, label: 'Box of mooring ropes: smashed' },
  { ft: 110, x: 286, label: 'Iron railings: bent. Life buoy: torn away' },
  { ft: 114, x: 272, label: 'Stone of over a ton: thrown onto the path' },
  { ft: 200, x: 345, label: 'Turf on the clifftop: ripped up' },
]
export function WestLanding() {
  const [h, setH] = useState(0)
  const seaY = 300 - h * PX
  return (
    <div>
      <h2 className="title">The west landing</h2>
      <p className="lede">29 December. Superintendent Robert Muirhead, who hired all three men, searches the island. The east landing is untouched. The west landing is wrecked.</p>
      <svg className="scene" viewBox="0 0 400 330" role="img" aria-label="Cross-section of the west landing cliff with storm damage at different heights" style={{ marginTop: 10 }}>
        <NightSky w={400} h={330} />
        {/* the sea climbing */}
        <motion.path animate={{ d: `M0 ${seaY} Q50 ${seaY - 14} 100 ${seaY} T200 ${seaY} T300 ${seaY} T400 ${seaY} V330 H0 Z` }}
          transition={{ type: 'spring', stiffness: 60, damping: 14 }} fill="#1f4652" opacity=".85" />
        <motion.path animate={{ d: `M0 ${seaY + 6} Q60 ${seaY - 4} 120 ${seaY + 6} T240 ${seaY + 6} T360 ${seaY + 6} T480 ${seaY + 6} V330 H0 Z` }}
          transition={{ type: 'spring', stiffness: 50, damping: 14 }} fill="#15313b" />
        {/* cliff */}
        <path d="M200 330 V290 L212 284 L222 240 L232 200 L250 172 L262 150 L282 120 L300 70 L310 60 H400 V330 Z" fill="#1a2a30" />
        <path d="M200 330 V290 L212 284 L222 240 L232 200 L250 172 L262 150 L282 120 L300 70 L310 60" stroke="#3c5a46" strokeWidth="2" fill="none" />
        <path d="M310 60 H400" stroke="#4e7a58" strokeWidth="6" />
        <path d="M250 172 H300" stroke="#6f8790" strokeWidth="3" />
        <text x="306" y="190" fill="#9fb3ba" fontSize="10">crane platform</text>
        {/* height ticks */}
        {[0, 50, 100, 150, 200].map(ft => (
          <g key={ft}>
            <path d={`M14 ${300 - ft * PX} H40`} stroke="#6f8790" strokeWidth="1" />
            <text x="44" y={304 - ft * PX} fill="#9fb3ba" fontSize="11">{ft} ft</text>
          </g>
        ))}
        {MARKS.map(m => {
          const hit = h >= m.ft
          const y = 300 - m.ft * PX
          return (
            <g key={m.label}>
              <motion.circle cx={m.x} cy={y} r={hit ? 7 : 5} animate={{ fill: hit ? '#e0735a' : '#c9d6da' }} />
              {hit && <motion.circle cx={m.x} cy={y} r={7} fill="none" stroke="#e0735a" initial={{ r: 7, opacity: 1 }} animate={{ r: 20, opacity: 0 }} transition={{ duration: 0.8 }} />}
            </g>
          )
        })}
      </svg>
      <div className="panel" style={{ marginTop: 10 }}>
        <label htmlFor="wave" style={{ fontWeight: 700 }}>How high did the sea reach? <span style={{ color: 'var(--lamp)' }}>{h} ft</span></label>
        <input id="wave" type="range" min={0} max={210} step={2} value={h} onChange={e => setH(+e.target.value)}
          style={{ width: '100%', accentColor: '#f3c35b', height: 40 }} />
        <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0 0', display: 'grid', gap: 6 }}>
          {MARKS.map(m => (
            <li key={m.label} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 15, color: h >= m.ft ? 'var(--paper)' : 'var(--fog)' }}>
              <span style={{ width: 10, height: 10, borderRadius: 5, flex: 'none', background: h >= m.ft ? '#e0735a' : '#4d6670' }} />
              <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{m.ft < 150 ? '≈110 ft' : '200 ft'}</span>
              <span>{m.label}</span>
            </li>
          ))}
        </ul>
        {h >= 200 && <p style={{ marginTop: 10, fontWeight: 700, color: 'var(--lamp)' }}>That is as tall as a 20-storey building. Turf torn up at the clifftop says the sea, or its spray, really did reach that high.</p>}
      </div>
      <TapQuestion q="The east landing is untouched. The west landing is wrecked. What does that point to?"
        options={['A huge sea hit the west side, where the men had gone', 'Someone smashed it on purpose to hide a crime', 'The east landing was repaired before anyone arrived']}
        answer={0}
        explain="Muirhead's report says the men most likely went down to secure the box of ropes and were swept away by a huge sea." />
    </div>
  )
}

/* ---------- 6. Legend or record ---------- */
const CARDS = [
  { t: 'A chair lay knocked over in the kitchen.', real: false, why: 'Legend. It comes from a 1912 poem, "Flannan Isle" by Wilfrid Gibson. The records say the kitchen was tidy.' },
  { t: 'The clocks had stopped.', real: true, why: 'Record. The ship\'s captain said so in his telegram on 26 December.' },
  { t: 'A meal sat uneaten on the table.', real: false, why: 'Legend. Also from the poem. Moore found the dishes cleaned and put away.' },
  { t: 'Two sets of oilskins were gone. One was left behind.', real: true, why: 'Record. That is how Muirhead worked out who went out, and how.' },
  { t: 'The log said McArthur was crying and ended "God is over all".', real: false, why: 'Legend. These entries were invented decades later. The writer Mike Dash showed they are fake. The real log stops on 13 December.' },
  { t: 'The sea moved a stone heavier than a ton.', real: true, why: 'Record. It is in Muirhead\'s report.' },
  { t: 'A ghost ship, "the Phantom of the Seven Hunters", took them.', real: false, why: 'Legend. Like the sea serpent and the foreign spies, it appears nowhere in the records.' },
]
export function LegendOrRecord() {
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const done = k >= CARDS.length
  const c = CARDS[k]
  const pick = (real: boolean) => { if (ans !== null) return; setAns(real); if (real === c.real) setScore(s => s + 1) }
  return (
    <div>
      <h2 className="title">Legend or record?</h2>
      <p className="lede">Over a hundred years the story grew. Sort what's in the official records from what was added later.</p>
      <div style={{ position: 'relative', marginTop: 14, minHeight: 300 }}>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={k} initial={{ opacity: 0, rotate: -3, y: 20 }} animate={{ opacity: 1, rotate: 0, y: 0 }} exit={{ opacity: 0, x: ans === c.real ? 120 : -120, rotate: 6 }}
              transition={{ duration: 0.4 }}
              style={{ background: '#e8e1cf', color: '#2a2418', borderRadius: 16, padding: 20, boxShadow: '0 18px 40px rgba(0,0,0,.45)' }}>
              <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.7 }}>Card {k + 1} of {CARDS.length}</div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(24px,5.4vw,30px)', lineHeight: 1.2, margin: '10px 0 16px' }}>{c.t}</p>
              {ans === null ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button className="btn" style={{ borderColor: '#9b3b26', color: '#9b3b26' }} onClick={() => pick(false)}>Legend</button>
                  <button className="btn" style={{ borderColor: '#2b6b45', color: '#2b6b45' }} onClick={() => pick(true)}>In the records</button>
                </div>
              ) : (
                <div>
                  <p style={{ fontWeight: 700, color: ans === c.real ? '#2b6b45' : '#9b3b26' }}>{ans === c.real ? 'Right.' : 'Not quite.'} {c.why}</p>
                  <button className="btn" style={{ borderColor: '#2a2418', color: '#2a2418', marginTop: 6 }} onClick={() => { setK(k + 1); setAns(null) }}>Next card</button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel">
              <p style={{ fontFamily: 'var(--serif)', fontSize: 32 }}>{score} of {CARDS.length} right</p>
              <p className="lede">A poem in 1912 and fake log entries decades later turned a hard, sad accident into a ghost story. The real records are quieter, and still strange.</p>
              <button className="btn" onClick={() => { setK(0); setScore(0) }}>Sort again</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- 7. Theories ---------- */
const THEORIES = [
  { t: 'A giant wave at the west landing', ev: 85, note: 'The landing was wrecked 110 ft up. Two sets of oilskins were gone. It was the official finding.' },
  { t: 'Two were swept away. The third ran to help', ev: 80, note: 'Explains McArthur\'s coat left on its peg, and why all three are gone. A 2015 study argued for this.' },
  { t: 'A fight at the cliff edge', ev: 12, note: 'Three men alone for weeks. But nothing in the house showed a struggle.' },
  { t: 'Ghost ship, sea serpent or spies', ev: 2, note: 'Stories that grew later. No evidence at all.' },
]
export function Theories() {
  const [vote, setVote] = useState<number | null>(null)
  return (
    <div>
      <h2 className="title">So what happened?</h2>
      <p className="lede">Weigh the theories. Tap the one you believe.</p>
      <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
        {THEORIES.map((th, k) => (
          <motion.button key={th.t} onClick={() => setVote(k)} whileTap={{ scale: 0.98 }}
            style={{ textAlign: 'left', padding: 14, borderRadius: 16, background: vote === k ? '#1a2a31' : 'var(--deep)',
              border: `1.5px solid ${vote === k ? 'var(--lamp)' : 'var(--line)'}` }}>
            <b style={{ fontSize: 17 }}>{th.t}</b>
            {vote !== null && (
              <>
                <div style={{ height: 10, borderRadius: 5, background: 'rgba(159,179,186,.2)', margin: '10px 0 6px', overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${th.ev}%` }} transition={{ duration: 0.9, delay: k * 0.12 }}
                    style={{ height: '100%', background: th.ev > 50 ? 'var(--true)' : 'var(--myth)' }} />
                </div>
                <span style={{ fontSize: 14, color: 'var(--mist)' }}>Evidence: {th.note}</span>
              </>
            )}
          </motion.button>
        ))}
      </div>
      {vote !== null && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="panel" style={{ marginTop: 14 }}>
          <b style={{ color: 'var(--lamp)' }}>The official finding, 8 January 1901</b>
          <p>The men most likely went down in the storm to secure the ropes and were swept away by a huge sea.</p>
          <b style={{ color: 'var(--myth)' }}>What nobody can answer</b>
          <p>Why all three left the light at once, which broke the rules. What made McArthur run out without his coat. The sea never gave the bodies back.</p>
        </motion.div>
      )}
    </div>
  )
}

/* ---------- 8. Epilogue ---------- */
export function Epilogue() {
  return (
    <div>
      <h2 className="title">The light still turns</h2>
      <svg className="scene" viewBox="0 0 400 240" role="img" aria-label="The lighthouse shining over a calm night sea" style={{ marginTop: 10 }}>
        <NightSky w={400} h={240} />
        <Rock x={200} y={150} w={170} h={70} />
        <Lighthouse x={206} base={152} h={74} lit="on" />
        <Waves y={204} width={400} color="#15313b" amp={3} speed={16} />
        <Waves y={218} width={400} color="#0a1a20" amp={4} speed={10} />
      </svg>
      <p className="lede" style={{ marginTop: 12 }}>The captain's telegram guessed they had been <i>"blown over the cliffs or drowned trying to secure a crane."</i></p>
      <div className="panel" style={{ marginTop: 10, display: 'grid', gap: 8 }}>
        <span>James Ducat left a wife and four children.</span>
        <span>Donald McArthur left a wife and two children.</span>
        <span>Thomas Marshall left his father, a brother and a sister.</span>
        <span className="mute">On 28 September 1971 the light was automated. Nobody has lived on the island since.</span>
      </div>
      <p style={{ fontFamily: 'var(--serif)', fontSize: 28, margin: '18px 0 6px' }}>Every night the light still turns. Nobody keeps it.</p>
      <details style={{ marginTop: 18, color: 'var(--fog)', fontSize: 14 }}>
        <summary style={{ cursor: 'pointer', minHeight: 44 }}>Sources</summary>
        <p>National Records of Scotland, Northern Lighthouse Board records and blog (2023). Superintendent Muirhead's report, 8 January 1901. Wikipedia, "Flannan Isles Lighthouse". Mike Dash, Fortean Times, on the fake log entries.</p>
      </details>
    </div>
  )
}
