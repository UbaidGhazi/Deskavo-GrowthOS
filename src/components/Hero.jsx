import { Button } from './Button.jsx'
import { DraftCard } from './DraftCard.jsx'
import { Scene } from './Scene.jsx'
import { STOPS } from './stops.jsx'
import { HUES } from '../lib/iso.js'
import { useDraftDemo } from './useDraftDemo.js'

/** The floor of the picture, carried on into the background. */
function Floor() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full [mask-image:linear-gradient(200deg,#000,transparent_62%)]">
      <defs>
        <pattern id="floor" width="140" height="70" patternUnits="userSpaceOnUse">
          <path d="M70 2 136 35 70 68 4 35Z" fill="#fff" opacity=".3" />
          <path d="M0-33 66 0 0 33-66 0ZM140-33 206 0 140 33 74 0ZM0 37 66 70 0 103-66 70ZM140 37 206 70 140 103 74 70Z" fill="#5125dc" opacity=".07" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#floor)" />
    </svg>
  )
}

export function Hero({ sending }) {
  const demo = useDraftDemo(sending)
  return (
    <div id="top" className="relative -mt-17 overflow-hidden bg-[linear-gradient(180deg,#cdc1ff_0,#dcd3ff_35%,#ece7ff_68%,var(--color-soft)_100%)] pt-30 pb-[clamp(4rem,8vw,6rem)] tab:pt-34">
      <Floor />
      <div className="wrap relative">
        <div className="mb-[clamp(2.5rem,5vw,3.5rem)] grid items-end gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-6 tab:grid-cols-[1.35fr_1fr]">
          <h1 className="text-[clamp(2.75rem,6.4vw,5rem)] leading-[1.02] tracking-[-0.045em]">
            AI does the marketing. <span className="block text-violet">You say yes.</span>
          </h1>
          <div>
            <p className="mb-6 text-[1.12rem] leading-[1.55] text-pretty text-[#33325c]">
              AI marketing automation for small businesses. It answers enquiries, follows up on leads and writes your posts and
              emails. No email or post goes out until you approve it.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#ask" arrow>
                Get early access
              </Button>
              <Button href="#why" look="plain">
                What you get
              </Button>
            </div>
          </div>
        </div>

        <section aria-label="How the system works. Try approving a draft" className="relative rounded-[28px] border border-white/90 bg-white/55 p-2 shadow-[0_40px_80px_-40px_rgb(50_25_140/0.5)]">
          <Scene lit={demo.lit} />
          <ol className="flex flex-wrap gap-x-4 gap-y-1 px-3 pt-3.5 pb-1 text-[0.95rem] font-medium stage:hidden">
            {STOPS.map((s) => (
              <li key={s.name}>
                <span className="mr-1.5 inline-block size-2.5 rounded-full" style={{ background: HUES[s.hue].faces[0] }} />
                {s.name}
              </li>
            ))}
          </ol>
          <DraftCard {...demo} />
        </section>
      </div>
    </div>
  )
}
