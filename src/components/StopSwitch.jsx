const LINES = [
  { label: 'Emails today', on: '6 of 10', stops: true },
  { label: 'Scheduled posts', on: '3 waiting', stops: true },
  { label: 'Someone opts out', on: 'Never emailed again' },
]

/** Also switches the hero's demo: with sending off, its drafts cannot be approved. */
export function StopSwitch({ sending, setSending }) {
  return (
    <section id="control" className="band">
      <div className="wrap grid items-center gap-x-[clamp(2rem,6vw,5rem)] gap-y-8 tab:grid-cols-2">
        <div>
          <h2 className="heading">One switch stops everything.</h2>
          <p className="mt-4 max-w-xl text-[1.15rem] text-muted">
            Emails and posts stop at once. New enquiries still come in, so you lose nothing while you take a look.
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-lift">
          <button
            type="button"
            role="switch"
            aria-checked={sending}
            onClick={() => setSending(!sending)}
            className="flex w-full items-center justify-between gap-4 border-b border-line pb-4.5 text-left font-display text-xl font-semibold"
          >
            {sending ? 'Sending is on' : 'Sending is off'}
            <span aria-hidden="true" className={`h-9 w-15.5 shrink-0 rounded-full p-1 transition-colors ${sending ? 'bg-violet' : 'bg-field'}`}>
              <span className={`block size-7 rounded-full bg-white shadow-[0_2px_5px_rgb(20_19_66/0.3)] transition-transform ease-soft ${sending ? 'translate-x-6.5' : ''}`} />
            </span>
          </button>
          <ul className="divide-y divide-line">
            {LINES.map(({ label, on, stops }) => {
              const stopped = stops && !sending
              return (
                <li key={label} className="flex justify-between gap-4 py-3.5 last:pb-0">
                  <span>{label}</span>
                  <b className={`text-right font-semibold ${stopped ? 'text-coral' : ''}`}>{stopped ? 'Stopped' : on}</b>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
