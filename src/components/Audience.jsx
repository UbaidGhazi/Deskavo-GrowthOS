const WHO = [
  ['Trades and home services', 'Catch estimate requests while you are on the job.'],
  ['Salons and studios', 'Turn late-night messages into bookings.'],
  ['Clinics and practices', 'Answer common questions and free up the front desk.'],
  ['Agencies and consultants', 'Keep your own marketing going when client work is busy.'],
]

export function Audience() {
  return (
    <section className="band">
      <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,5rem)] gap-y-8 tab:grid-cols-2">
        <h2 className="heading">Made for small businesses that would rather do the work than chase it.</h2>
        <dl className="divide-y divide-line">
          {WHO.map(([name, gain]) => (
            <div key={name} className="py-4.5 first:pt-0">
              <dt className="font-display text-[1.2rem] leading-[1.4] font-semibold tracking-[-0.02em]">{name}</dt>
              <dd className="mt-0.5 text-muted">{gain}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
