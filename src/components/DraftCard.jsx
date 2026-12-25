import { Button } from './Button.jsx'

function Check({ ok, children }) {
  return (
    <li className="relative py-0.5 pl-6">
      <span aria-hidden="true" className={`absolute left-0 font-bold ${ok ? 'text-mint' : 'text-coral'}`}>
        {ok ? '✓' : '×'}
      </span>
      {!ok && <span className="sr-only">Problem: </span>}
      {children}
    </li>
  )
}

export function DraftCard({ draft, place, stamp, message, approve, sendBack }) {
  return (
    <div className="mx-auto mt-4 max-w-lg px-1.5 stage:absolute stage:top-9 stage:left-7 stage:mt-0 stage:w-78 stage:px-0">
      <div className="relative rounded-[20px] border border-line bg-white p-5 shadow-lift">
        <div className="flex justify-between gap-4 border-b border-line pb-3 text-[0.95rem]">
          <span className="font-semibold">{draft.kind}</span>
          <span className="text-muted">{place}</span>
        </div>
        <h2 className="mt-3 mb-1 text-[1.15rem] leading-[1.3] tracking-[-0.02em]">{draft.title}</h2>
        <p className="text-[0.97rem] leading-normal text-muted">{draft.body}</p>
        <ul className="mt-3 mb-4 text-[0.93rem]">
          {draft.checks.map((c) => (
            <Check key={c} ok>
              {c}
            </Check>
          ))}
          {draft.block && <Check>{draft.block}</Check>}
        </ul>
        <div className="flex flex-wrap gap-2">
          <Button size="small" onClick={approve}>
            Approve
          </Button>
          <Button size="small" look="plain" onClick={sendBack}>
            Send back
          </Button>
        </div>
        {stamp && (
          <span aria-hidden="true" className="stamp absolute top-[40%] right-4 [transform:rotate(-9deg)] rounded-xl border-3 border-coral bg-white px-4 py-1.5 font-display text-[1.6rem] leading-[1.1] font-bold text-coral">
            {stamp}
          </span>
        )}
      </div>
      <p aria-live="polite" className="mt-3 min-h-17 px-1.5 text-[0.95rem] leading-[1.45] font-medium stage:px-0">
        {message}
      </p>
    </div>
  )
}
