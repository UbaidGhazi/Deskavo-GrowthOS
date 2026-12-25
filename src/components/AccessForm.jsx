import { useState } from 'react'
import { Button } from './Button.jsx'

const EMPTY = { name: '', email: '', business: '', time: '', agree: false }
const CHECKS = {
  name: (v) => v.trim().length > 1 || 'Enter your name.',
  email: (v) => /^\S+@\S+\.\S+$/.test(v.trim()) || 'Enter your work email.',
  business: (v) => v.trim() !== '' || 'Enter your business name.',
  agree: (v) => v || 'Tick the box so we can contact you.',
}
const problem = (field, value) => {
  const result = CHECKS[field]?.(value) ?? true
  return result === true ? undefined : result
}

const INPUT = 'mt-1.5 block min-h-12 w-full rounded-xl border border-field px-4 py-2.5 aria-invalid:border-coral'

function Problem({ id, children }) {
  return (
    <p id={id} aria-live="polite" className={children ? 'mt-1 text-[0.93rem] text-coral' : ''}>
      {children}
    </p>
  )
}

export function AccessForm() {
  const [values, setValues] = useState(EMPTY)
  const [problems, setProblems] = useState({})
  const [done, setDone] = useState(false)

  function change(field, value) {
    setValues({ ...values, [field]: value })
    setDone(false)
    if (problems[field]) setProblems({ ...problems, [field]: problem(field, value) })
  }

  function submit(event) {
    event.preventDefault()
    const found = Object.fromEntries(Object.keys(CHECKS).map((f) => [f, problem(f, values[f])]))
    setProblems(found)
    const first = Object.keys(found).find((f) => found[f])
    if (first) return event.currentTarget.elements[first].focus()
    // Nothing receives the form yet. When the server exists, send the values here.
    setDone(true)
  }

  const field = (name) => ({
    id: name,
    name,
    'aria-invalid': problems[name] ? true : undefined,
    'aria-describedby': `${name}-problem`,
    onChange: (e) => change(name, e.target.type === 'checkbox' ? e.target.checked : e.target.value),
    ...(name === 'agree' ? { checked: values.agree } : { value: values[name], className: INPUT }),
  })
  const text = (name, label, props) => (
    <div>
      <label htmlFor={name} className="text-[0.98rem] font-medium">
        {label}
      </label>
      <input {...field(name)} {...props} />
      <Problem id={`${name}-problem`}>{problems[name]}</Problem>
    </div>
  )

  return (
    <section id="ask" className="band bg-navy text-white">
      <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,5rem)] gap-y-8 tab:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.05] tracking-[-0.03em]">
            Be one of the <span className="block text-lilac">first to try it.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[1.15rem] text-[#c9c8e6]">Tell us about your business. We’ll show you the system with drafts written for you.</p>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-4.5 rounded-[28px] bg-white p-[clamp(1.35rem,4vw,2.5rem)] text-navy">
          {text('name', 'Your name', { autoComplete: 'name' })}
          {text('email', 'Work email', { type: 'email', autoComplete: 'email' })}
          {text('business', 'Business name', { autoComplete: 'organization' })}
          <div>
            <label htmlFor="time" className="text-[0.98rem] font-medium">
              What takes most of your marketing time? (optional)
            </label>
            <textarea id="time" name="time" rows={3} value={values.time} onChange={(e) => change('time', e.target.value)} className={INPUT} />
          </div>
          <div>
            <label className="flex items-start gap-3 text-[0.98rem]">
              <input type="checkbox" {...field('agree')} className="mt-0.5 size-5.5 shrink-0 accent-violet" />
              You may contact me about this request.
            </label>
            <Problem id="agree-problem">{problems.agree}</Problem>
          </div>
          <Button type="submit">Get early access</Button>
          <p role="status" className={done ? 'font-medium' : 'sr-only'}>
            {done && 'This form is not connected yet, so nothing was sent.'}
          </p>
        </form>
      </div>
    </section>
  )
}
