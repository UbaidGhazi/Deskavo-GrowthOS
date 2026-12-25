import { HUES, point, points } from '../lib/iso.js'

/** A box standing at x, y: w along x, d along y, h high, starting z above the floor. */
export function Solid({ x, y, w, d = w, h, z = 0, hue }) {
  const [top, left, right] = HUES[hue].faces
  const x1 = x + w
  const y1 = y + d
  const t = z + h
  return (
    <>
      <polygon points={points(point(x, y1, t), point(x1, y1, t), point(x1, y1, z), point(x, y1, z))} fill={left} />
      <polygon points={points(point(x1, y1, t), point(x1, y, t), point(x1, y, z), point(x1, y1, z))} fill={right} />
      <polygon points={points(point(x, y, t), point(x1, y, t), point(x1, y1, t), point(x, y1, t))} fill={top} />
    </>
  )
}
