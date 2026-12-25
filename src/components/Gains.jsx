import { Solid } from './Solid.jsx'

const ACROSS = [0, 1, 2, 3, 4]

/** Every enquiry lands in the tray. */
const Tray = () => (
  <>
    <Solid x={-2.4} y={-2.4} w={4.8} h={12} hue="dark" />
    {[0, 1, 2].flatMap((x) =>
      [0, 1, 2].map((y) => {
        const cube = { x: -1.9 + x * 1.35, y: -1.9 + y * 1.35, w: 1.05, h: 22 }
        return x + y < 4 ? (
          <Solid key={`${x}${y}`} {...cube} z={12} hue={(x + y) % 3 ? 'sky' : 'pale'} />
        ) : (
          <g key={`${x}${y}`} className="bob">
            <Solid {...cube} z={34} hue="coral" />
          </g>
        )
      }),
    )}
  </>
)

/** Each follow-up is one step further. */
const Steps = () => [3, 2, 1, 0].map((i) => <Solid key={i} x={-1.3} y={1.5 - i * 1.25} w={2.6} d={1.15} h={10 + i * 12} hue={i === 3 ? 'coral' : 'pale'} />)

/** A week of posts on a calendar. */
const PLANNED = { '0,1': 'blue', '1,0': 'sky', '2,2': 'coral', '3,1': 'blue', '4,0': 'violet' }
const Week = () => (
  <>
    <Solid x={-2.6} y={-2.1} w={5.2} d={4.2} h={10} hue="dark" />
    {ACROSS.flatMap((x) =>
      [0, 1, 2].map((y) => {
        const hue = PLANNED[`${x},${y}`]
        return <Solid key={`${x}${y}`} x={-2.4 + x * 0.98} y={-1.85 + y * 1.28} w={0.84} d={1.1} h={hue ? 20 : 6} z={10} hue={hue ?? 'pale'} />
      }),
    )}
  </>
)

/** Where the customers came from. */
const Bars = () => (
  <>
    <Solid x={-2.5} y={-1.3} w={5} d={2.6} h={8} hue="dark" />
    {[['sky', 34], ['blue', 78], ['coral', 50], ['violet', 104]].map(([hue, h], i) => (
      <Solid key={hue} x={-2.2 + i * 1.18} y={-0.5} w={0.9} h={h} z={8} hue={hue} />
    ))}
  </>
)

const GAINS = [
  {
    title: 'Never lose an enquiry again',
    text: 'Calls, website chats and forms get an answer, even after hours. Every name, number and question is saved in one place.',
    Art: Tray, wide: true, colour: 'from-[#b9dbf9] to-[#e2f0fd]',
  },
  {
    title: 'Follow up while they still remember you',
    text: 'AI drafts the next email for each lead. You read it, say yes, and it goes out. If they reply or opt out, it stops.',
    Art: Steps, colour: 'from-[#ffe9de] to-[#fdd9c5]',
  },
  {
    title: 'Post every week without writing a word',
    text: 'Get social media posts in your own voice, planned on a calendar. Change a line or approve it as it is.',
    Art: Week, colour: 'from-[#d5e0ff] to-[#eaf0ff]',
  },
  {
    title: 'See which marketing brings customers',
    text: 'Follow each sale back to the post, call, email or search that started it. Then do more of what works.',
    Art: Bars, wide: true, colour: 'from-[#ece6ff] to-[#d9cffb]',
  },
]

function Gain({ title, text, Art, wide, colour }) {
  return (
    <article
      className={`grid items-center gap-4 rounded-[28px] bg-linear-160 p-[clamp(1.5rem,3vw,2.5rem)] ${colour} ${wide ? 'tab:col-span-7 tab:grid-cols-[1.15fr_1fr]' : 'content-between tab:col-span-5'}`}
    >
      <svg viewBox="342 302 300 215" aria-hidden="true" className={`mx-auto h-auto w-full max-w-68 tab:max-w-76 ${wide ? 'tab:order-1 tab:max-w-none' : ''}`}>
        <Art />
      </svg>
      <div>
        <h2 className="text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] tracking-[-0.03em]">{title}</h2>
        <p className="mt-3 leading-[1.55] text-[#3b3d5e]">{text}</p>
      </div>
    </article>
  )
}

export function Gains() {
  return (
    <section id="why" aria-label="What you get" className="band bg-soft">
      <div className="wrap">
        <p className="mx-auto max-w-4xl text-center font-display text-[clamp(1.6rem,3.5vw,2.75rem)] leading-[1.17] font-semibold tracking-[-0.03em] text-balance">
          Customers look for you at night, on weekends and while your hands are full.{' '}
          <span className="text-muted">The one who answers first often gets the job. Let that be you.</span>
        </p>
        <div className="mt-[clamp(2.5rem,6vw,4.5rem)] grid gap-5 tab:grid-cols-12">
          {GAINS.map((g) => (
            <Gain key={g.title} {...g} />
          ))}
        </div>
      </div>
    </section>
  )
}
