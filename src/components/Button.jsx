const LOOK = {
  main: 'border-violet bg-violet text-white shadow-violet hover:bg-violet-dark',
  plain: 'border-[#d9d2f3] bg-white text-navy shadow-[0_10px_24px_-14px_rgb(60_30_150/0.4)] hover:bg-[#f5f2ff]',
}
const SIZE = {
  normal: 'min-h-13 px-7 text-[1.05rem]',
  small: 'min-h-11 px-5 text-[0.95rem]',
}

/** A link when it gets an href, otherwise a button. */
export function Button({ look = 'main', size = 'normal', arrow = false, className = '', children, ...props }) {
  const Tag = props.href ? 'a' : 'button'
  return (
    <Tag
      {...props}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full border py-2 leading-tight font-medium whitespace-nowrap transition-colors focus-visible:outline-navy ${LOOK[look]} ${SIZE[size]} ${className}`}
    >
      {children}
      {arrow && (
        <svg viewBox="0 0 16 16" aria-hidden="true" className="w-4 fill-none stroke-current transition-transform duration-300 ease-soft group-hover:translate-x-0.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
        </svg>
      )}
    </Tag>
  )
}
