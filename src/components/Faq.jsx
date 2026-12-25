import { PRODUCT } from '../site.js'

const QUESTIONS = [
  ['What is AI marketing automation?', `It is software that does the repeated parts of marketing for you: answering enquiries, following up on leads, and writing posts and emails. With ${PRODUCT}, a person still approves everything before it goes out.`],
  ['Can the AI send something by mistake?', 'No email or post leaves without a person’s approval. The daily limit and the opt-out list are fixed rules that the AI cannot change.'],
  ['Do I have to approve every single email?', 'Yes, for now. You can open a draft, check it and approve it from one list.'],
  ['Can I run more than one brand?', 'Yes. Each brand keeps its own voice, sender and results, and you see them in one place.'],
  ['Do I need marketing experience?', 'No. You tell it about your business once. It prepares the work, and you say yes, change it or send it back.'],
  ['Will it run my paid ads?', 'Not yet. It shows which ads bring enquiries, but the spending stays in your hands.'],
]

export function Faq() {
  return (
    <section className="band pt-0">
      <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,5rem)] gap-y-8 tab:grid-cols-[0.8fr_1.2fr]">
        <h2 className="heading">Good questions</h2>
        <div className="divide-y divide-line border-b border-line">
          {QUESTIONS.map(([question, answer], i) => (
            <details key={question} open={i === 0}>
              <summary className="py-4.5 font-display text-[1.1rem] leading-[1.4] font-semibold">{question}</summary>
              <p className="pb-5 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
