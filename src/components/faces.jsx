// Text and small shapes drawn on the sides of the blocks.
export const Label = ({ x, y, light, children }) => (
  <text x={x} y={y} fill={light ? '#fff' : '#141342'}>
    {children}
  </text>
)

/** Rows of small rectangles. fill is a colour or (column, row) => colour; blink is the delay between neighbours. */
export function Squares({ x, y, cols, rows = 1, w, h, gap, fill, blink }) {
  return Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols
    const r = Math.floor(i / cols)
    return (
      <rect
        key={i}
        x={x + c * (w + gap)}
        y={y + r * (h + gap)}
        width={w}
        height={h}
        fill={typeof fill === 'function' ? fill(c, r) : fill}
        className={blink && 'blink'}
        style={blink && { '--d': `${(i * blink).toFixed(2)}s` }}
      />
    )
  })
}
