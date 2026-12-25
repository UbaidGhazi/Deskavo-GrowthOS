import { Label, Squares } from './faces.jsx'

// The five blocks of the hero picture, in the order the work passes through them.
const NAVY = '#141342'

const CRM_COLOURS = ['#5125dc', '#7d7bd0', '#c9d6ff', '#3765eb']

export const STOPS = [
  {
    name: 'Enquiries', hue: 'sky', x: 0, y: 0, w: 2.6, h: 50,
    left: (
      <>
        <Label x={8} y={19}>Website, phone,</Label>
        <Label x={8} y={33}>posts and ads</Label>
      </>
    ),
    right: <Squares x={10} y={20} cols={3} w={20} h={18} gap={7} fill={NAVY} blink={0.5} />,
  },
  {
    name: 'AI helpers', hue: 'blue', x: 0, y: -4.8, w: 2.6, h: 104,
    left: (
      <>
        <Label x={8} y={19} light>Score</Label>
        <Squares x={8} y={26} cols={7} w={9} h={12} gap={2.5} fill={(c) => (c < 6 ? '#fff' : '#8eaaf8')} blink={0.16} />
        <Label x={8} y={59} light>Write</Label>
        {[74, 58, 68].map((w, i) => (
          <rect key={w} x={8} y={66 + i * 9} width={w} height={4.5} fill="#fff" className="blink" style={{ '--d': `${i * 0.4}s` }} />
        ))}
      </>
    ),
    right: (
      <>
        <Label x={8} y={19} light>Six at work</Label>
        <Squares x={10} y={30} cols={3} rows={2} w={21} h={26} gap={6} fill={(c, r) => ((c + r) % 2 ? '#8eaaf8' : '#fff')} blink={0.3} />
      </>
    ),
  },
  {
    name: 'You say yes', hue: 'coral', x: 5.2, y: -4.8, w: 3.4, h: 52,
    top: <path d="M38 74 L56 92 L92 50" fill="none" stroke="#fff" strokeWidth={13} />,
    left: (
      <>
        <Label x={10} y={21}>Approve, change</Label>
        <Label x={10} y={35}>or send back</Label>
      </>
    ),
    right: (
      <>
        <Label x={10} y={20}>Waiting for you</Label>
        <Squares x={10} y={27} cols={3} w={30} h={13} gap={6} fill={(c) => (c ? '#ffc3a6' : NAVY)} />
      </>
    ),
  },
  {
    name: 'Sending', hue: 'violet', x: 5.2, y: -10, w: 2.6, h: 84,
    left: (
      <>
        <Label x={8} y={20} light>Emails today</Label>
        <Squares x={8} y={28} cols={10} w={5.5} h={26} gap={2.6} fill={(c) => (c < 6 ? '#fff' : '#8f72ee')} />
        <Label x={8} y={70} light>6 of 10</Label>
      </>
    ),
    right: [16, 48].map((y, i) => (
      <g key={y}>
        <rect x={18} y={y} width={58} height={25} fill="#e9e2ff" className="blink" style={{ '--d': `${i * 0.8}s` }} />
        <path d={`M18 ${y} l29 14 l29 -14`} fill="none" stroke="#5125dc" strokeWidth={2.5} />
      </g>
    )),
  },
  {
    name: 'Your CRM', hue: 'navy', x: 10.1, y: -10, w: 2.8, h: 66,
    left: (
      <>
        <Label x={9} y={20} light>Every lead and</Label>
        <Label x={9} y={34} light>every decision</Label>
        <Squares x={9} y={43} cols={7} w={9} h={10} gap={3} fill={(c) => (c % 3 ? '#7d7bd0' : '#fff')} />
      </>
    ),
    right: <Squares x={9} y={11} cols={6} rows={4} w={11.5} h={9} gap={3} fill={(c, r) => CRM_COLOURS[(c * 3 + r * 5) % 4]} blink={0.12} />,
  },
]
