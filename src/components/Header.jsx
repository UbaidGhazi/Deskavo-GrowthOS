import { PRODUCT } from '../site.js'
import { Button } from './Button.jsx'

const LINKS = [
  ['#why', 'What you get'],
  ['#crew', 'The AI team'],
  ['#control', 'Your control'],
]

export function Header() {
  return (
    <header className="wrap sticky top-2 z-10 flex h-15 items-center justify-between gap-3 rounded-full border border-white bg-white/90 pr-1.5 pl-4.5 shadow-[0_12px_32px_-14px_rgb(20_19_66/0.25)] backdrop-blur-lg tab:gap-10 tab:pl-6">
      <a href="#top" className="font-brand text-[1.05rem] font-bold tracking-[-0.02em] whitespace-nowrap tab:text-xl">
        {PRODUCT}
      </a>
      <nav aria-label="Page" className="mr-auto hidden gap-7 text-[0.95rem] tab:flex">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="py-2.5 hover:text-violet-dark">
            {label}
          </a>
        ))}
      </nav>
      <Button href="#ask" size="small" className="max-tab:px-4">
        Get early access
      </Button>
    </header>
  )
}
