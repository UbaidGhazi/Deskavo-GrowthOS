import { memo, useSyncExternalStore } from 'react'
import { HUES, TILE, point, points } from '../lib/iso.js'
import { Solid } from './Solid.jsx'
import { STOPS } from './stops.jsx'

const WIDE = '(min-width: 73.75rem)' // --breakpoint-stage: the draft card lies on the left of the picture
const HEIGHT = 720
const WIDTH = 1325

function watchWidth(changed) {
  const query = matchMedia(WIDE)
  query.addEventListener('change', changed)
  return () => query.removeEventListener('change', changed)
}

/** Floor tiles: plain ones by colour, and each block's own ring with its distance from the block. */
function layFloor() {
  const plain = { '#eff1f8': [], '#f7f7fa': [], '#fff': [] }
  const rings = STOPS.map(() => [])
  for (let x = -20; x < 26; x++) {
    for (let y = -26; y < 20; y++) {
      const [cx, cy] = point(x + 0.5, y + 0.5)
      if (cx < -TILE || cx > WIDTH + TILE || cy < -TILE || cy > HEIGHT + TILE) continue
      const gaps = STOPS.map((b) => Math.max(Math.abs(x + 0.5 - b.x), Math.abs(y + 0.5 - b.y)) - b.w / 2)
      const gap = Math.min(...gaps)
      const mix = (((x * 73) ^ (y * 151)) >>> 0) % 7 // looks random, but is the same on every visit
      const ring = gap < 0.8 ? 0 : gap < 1.7 ? 1 : gap < 2.6 && mix < 5 ? 2 : -1
      const corners = [point(x + 0.04, y + 0.04), point(x + 0.96, y + 0.04), point(x + 0.96, y + 0.96), point(x + 0.04, y + 0.96)]
      if (ring < 0) {
        plain[mix < 2 ? '#eff1f8' : mix < 5 ? '#f7f7fa' : '#fff'].push(`M${corners.map((p) => p.join(' ')).join('L')}Z`)
        continue
      }
      const owner = gaps.indexOf(gap)
      rings[owner].push({
        points: points(...corners),
        fill: HUES[STOPS[owner].hue].tint[mix === 0 ? Math.min(ring + 1, 2) : ring],
        style: { '--d': `${(Math.max(0, gap) * 0.13).toFixed(2)}s` },
      })
    }
  }
  return { plain, rings }
}
const FLOOR = layFloor()

const PlainFloor = memo(function PlainFloor() {
  return Object.entries(FLOOR.plain).map(([fill, tiles]) => <path key={fill} d={tiles.join('')} fill={fill} stroke="#eceef6" />)
})

const Ring = memo(function Ring({ index, on }) {
  return FLOOR.rings[index].map((tile) => <polygon key={tile.points} {...tile} className={on ? 'glow' : undefined} />)
})

const BELTS = STOPS.slice(1).map((b, i) => [STOPS[i], b])

const Belts = memo(function Belts() {
  return BELTS.map(([a, b]) => {
    const x = Math.min(a.x, b.x) - 0.42
    const y = Math.min(a.y, b.y) - 0.42
    return <Solid key={b.name} x={x} y={y} w={Math.abs(a.x - b.x) + 0.84} d={Math.abs(a.y - b.y) + 0.84} h={4} hue="belt" />
  })
})

/** Cubes riding a belt from one block to the next. */
const Riders = memo(function Riders({ index, empty }) {
  const [a, b] = BELTS[index]
  const zero = point(0, 0)
  const from = point(a.x, a.y, 4).map((n, i) => n - zero[i])
  const to = point(b.x, b.y, 4).map((n, i) => n - zero[i])
  return (
    <g className={`transition-opacity duration-300 ${empty ? 'opacity-0' : ''}`}>
      {[0, 0.2, 0.4, 0.6, 0.8].map((part) => (
        <g
          key={part}
          className="ride"
          transform={`translate(${from.map((n, i) => (n + (to[i] - n) * part).toFixed(1)).join(' ')})`}
          style={{ '--d': `${-part * 5}s`, '--x0': `${from[0]}px`, '--y0': `${from[1]}px`, '--x1': `${to[0]}px`, '--y1': `${to[1]}px` }}
        >
          <Solid x={-0.22} y={-0.22} w={0.44} h={15} hue="sky" />
        </g>
      ))}
    </g>
  )
})

const Small = ({ x, y, w, h, hue }) => <Solid x={x - w / 2} y={y - w / 2} w={w} h={h} hue={hue} />

const Block = memo(function Block({ stop, on }) {
  const { x, y, w, h, hue, name } = stop
  const r = w / 2
  const face = (matrix, px, py) => ({ transform: `matrix(${matrix} ${point(px, py, h).join(' ')})` })
  return (
    <>
      <polygon
        points={points(point(x - r, y - r + 0.3), point(x + r + 0.3, y - r + 0.3), point(x + r + 0.3, y + r + 0.3), point(x - r, y + r + 0.3))}
        fill="rgb(20 19 66 / .16)"
      />
      <g className={`stop ${on ? 'on' : ''}`}>
        <Solid x={x - r} y={y - r} w={w} h={h} hue={hue} />
        <g {...face('1 -.5 1 .5', x - r, y + r)}>
          <text x={9} y={25} className="name" fill={HUES[hue].ink}>
            {name}
          </text>
          {stop.top}
        </g>
        <g {...face('1 .5 0 1', x - r, y + r)}>{stop.left}</g>
        <g {...face('1 -.5 0 1', x + r, y + r)}>{stop.right}</g>
      </g>
    </>
  )
})

/** The moving picture of the system. Belts 3 and 4 carry nothing until a draft is approved. */
export function Scene({ lit }) {
  const wide = useSyncExternalStore(watchWidth, () => matchMedia(WIDE).matches, () => true)
  return (
    <svg
      role="img"
      aria-label="Enquiries move to the AI helpers, wait for your yes, then go to sending and your CRM"
      viewBox={wide ? '0 85 1325 585' : '382 135 930 420'}
      className="scene block h-auto w-full rounded-[21px] bg-white"
    >
      <PlainFloor />
      {STOPS.map((s, i) => (
        <Ring key={s.name} index={i} on={lit === i} />
      ))}
      <Belts />
      {BELTS.map(([, b], i) => (
        <Riders key={b.name} index={i} empty={i > 1 && lit < 3} />
      ))}
      {/* Behind the blocks: the six helpers, and emails on their way */}
      {[5, 4, 3, 2, 1, 0].map((k) => (
        <g key={k} className={lit === 1 ? 'bob' : undefined} style={{ '--d': `${k * 0.12}s` }}>
          <Small x={0} y={-7 - k * 0.9} w={0.62} h={26} hue="blue" />
        </g>
      ))}
      {[2, 1, 0].map((k) => (
        <Small key={k} x={5.2} y={-12.2 - k} w={0.66} h={9 + k * 7} hue="violet" />
      ))}
      {/* Farthest first, so nearer blocks cover them */}
      {[1, 3, 0, 4, 2].map((i) => (
        <Block key={i} stop={STOPS[i]} on={lit === i} />
      ))}
      {/* In front: new leads, drafts and records */}
      {[0, 1, 2].map((k) => (
        <Small key={k} x={2.2 + k * 0.95} y={0} w={0.66} h={24} hue="sky" />
      ))}
      {[0, 1].map((k) => (
        <Small key={k} x={5.2} y={-2.3 + k * 0.95} w={0.7} h={4} hue="coral" />
      ))}
      {[0, 1, 2].map((k) => (
        <Small key={k} x={10.1} y={-7.8 + k * 0.95} w={0.62} h={30 - k * 8} hue="navy" />
      ))}
    </svg>
  )
}
