import { COMPANY, PRODUCT } from '../site.js'

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap border-t border-white/15 pt-8 pb-11">
        <p className="font-brand text-2xl leading-tight font-bold tracking-[-0.02em]">{PRODUCT}</p>
        <p className="mt-1.5 text-[0.92rem] text-[#b6c0d2]">By {COMPANY}</p>
      </div>
    </footer>
  )
}
