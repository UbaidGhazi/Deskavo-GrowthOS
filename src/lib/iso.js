// The isometric drawing kit. x runs down to the right, y down to the left, z up; one unit is one floor tile.
export const TILE = 35
const ORIGIN = [492, 420]
const round = (n) => Math.round(n * 10) / 10

export const point = (x, y, z = 0) => [round(ORIGIN[0] + (x - y) * TILE), round(ORIGIN[1] + ((x + y) * TILE) / 2 - z)]
export const points = (...list) => list.map((p) => p.join()).join(' ')

// faces: top, left side, right side. tint: the floor round a block, nearest first. ink: text on the top.
export const HUES = {
  sky: { faces: ['#a7d1f6', '#7db8ea', '#5a9bd3'], tint: ['#cfe6fb', '#e2f0fd', '#f1f8fe'], ink: '#141342' },
  blue: { faces: ['#4d78f5', '#3765eb', '#2446b0'], tint: ['#c9d6ff', '#dfe7ff', '#f0f4ff'], ink: '#fff' },
  coral: { faces: ['#ff8a55', '#f0642a', '#dd5a22'], tint: ['#ffd3bf', '#ffe5d9', '#fff3ed'], ink: '#141342' },
  violet: { faces: ['#7a55ee', '#5125dc', '#3d19ad'], tint: ['#d9cdff', '#e8e0ff', '#f5f1ff'], ink: '#fff' },
  navy: { faces: ['#33317f', '#1f1e5c', '#141342'], tint: ['#d2d4ec', '#e4e5f4', '#f3f3fa'], ink: '#fff' },
  dark: { faces: ['#2b2a6b', '#1c1b52', '#141342'] },
  belt: { faces: ['#1c1b52', '#0f0e33', '#0f0e33'] },
  pale: { faces: ['#fff', '#dfe3f3', '#c3c9e2'] },
}
