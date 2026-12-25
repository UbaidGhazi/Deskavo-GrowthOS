import { useState } from 'react'
import { HUES } from '../lib/iso.js'

const HELPERS = [
  { name: 'Content', does: 'Plans the calendar and writes posts in your voice.', log: ['Reads your approved facts', 'Writes a post for Tuesday', 'Puts it in Approvals'], stops: 'Every post waits for you.' },
  { name: 'Publishing', does: 'Schedules approved posts and collects the results.', log: ['Finds a post you approved', 'Schedules it for 9:00', 'Records 4 enquiries from it'], stops: 'No private messages to strangers.' },
  { name: 'Prospecting', does: 'Finds companies that fit and removes duplicates.', log: ['Checks 40 companies', 'Removes 6 duplicates', 'Asks you for the reason to contact'], stops: 'No email without a recorded reason to contact.' },
  { name: 'Reception', does: 'Answers calls and website chats.', log: ['Call from a salon owner', 'Answers and takes the details', 'Saves a new lead in the CRM'], stops: 'Hands over to a person when it isn’t sure.' },
  { name: 'Qualifying', does: 'Scores each lead and suggests the next step.', log: ['Reads Dana’s enquiry', 'Score 82: has a start date', 'Drafts a reply for you'], stops: 'Never offers a price or a discount.' },
  { name: 'Reporting', does: 'Shows enquiries, bookings and sales by source.', log: ['Counts 42 enquiries', 'Traces 3 sales to their source', 'Marks website visits as missing'], stops: 'Says so when a number is missing.' },
]

/** A flat box: x, y is the middle of its base. */
function Slab({ x, y, w, h, hue }) {
  const d = w / 2
  const [top, left, right] = HUES[hue].faces
  return (
    <>
      <polygon points={`${x - w},${y - h} ${x},${y + d - h} ${x},${y + d} ${x - w},${y}`} fill={left} />
      <polygon points={`${x + w},${y - h} ${x},${y + d - h} ${x},${y + d} ${x + w},${y}`} fill={right} />
      <polygon points={`${x},${y - d - h} ${x + w},${y - h} ${x},${y + d - h} ${x - w},${y - h}`} fill={top} />
    </>
  )
}

function Stack({ chosen, choose }) {
  return (
    <svg viewBox="0 0 390 440" aria-hidden="true" className="mx-auto h-auto w-full max-w-sm">
      {/* Lowest plate first; plate n carries n cubes */}
      {HELPERS.map((h, i) => ({ ...h, i })).reverse().map(({ name, i }) => {
        const on = i === chosen
        const y = 110 + i * 46
        return (
          <g key={name} onClick={() => choose(i)} className={`cursor-pointer transition-transform duration-350 ease-soft ${on ? 'translate-x-[26px]' : ''}`}>
            <Slab x={170} y={y} w={150} h={12} hue={on ? 'blue' : 'pale'} />
            {Array.from({ length: i + 1 }, (_, k) => (
              <Slab key={k} x={170 - 24 * k} y={y + 49 - 12 * k} w={10} h={11} hue={on ? 'coral' : 'sky'} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function Helpers() {
  const [chosen, setChosen] = useState(0)
  const { name, does, log, stops } = HELPERS[chosen]
  return (
    <section id="crew" className="band bg-lavender">
      <div className="wrap">
        <h2 className="heading text-center">Six helpers, each with a clear limit</h2>
        <div className="mt-10 grid items-center gap-x-8 gap-y-6 tab:grid-cols-[11rem_1fr_1.2fr]">
          <div role="group" aria-label="Helpers" className="grid grid-cols-2 gap-2 tab:grid-cols-1">
            {HELPERS.map((h, i) => (
              <button
                key={h.name}
                type="button"
                aria-pressed={i === chosen}
                onClick={() => setChosen(i)}
                className="min-h-12 rounded-[14px] bg-white/75 px-4.5 py-2 text-left leading-tight font-medium transition-colors hover:bg-white focus-visible:outline-navy aria-pressed:bg-navy aria-pressed:text-white"
              >
                {h.name}
              </button>
            ))}
          </div>
          <Stack chosen={chosen} choose={setChosen} />
          <div aria-live="polite" className="rounded-3xl bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-lift tab:min-h-96">
            <h3 className="mb-1 text-[1.6rem] leading-[1.2] tracking-[-0.02em]">{name}</h3>
            <p>{does}</p>
            <ol key={name} className="my-5 rounded-2xl bg-navy px-5 py-4 text-white">
              {log.map((line, i) => (
                <li key={line} className="line-in py-1 leading-[1.4] last:font-semibold last:text-sky" style={{ '--d': `${i * 0.35}s` }}>
                  {line}
                </li>
              ))}
            </ol>
            <p>
              <b className="font-semibold">Where it stops:</b> {stops}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
