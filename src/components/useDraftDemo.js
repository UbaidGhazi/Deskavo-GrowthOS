import { useCallback, useEffect, useRef, useState } from 'react'
import { DRAFTS } from './drafts.js'

/**
 * Plays one draft at a time: the enquiry comes in, the AI works on it, then it waits for the visitor's decision.
 * lit is the block now at work (its place in STOPS). Nothing is sent anywhere.
 */
export function useDraftDemo(sending) {
  const [index, setIndex] = useState(0)
  const [lit, setLit] = useState(0)
  const [stamp, setStamp] = useState(null)
  const [message, setMessage] = useState('Try it: the draft waits until you decide.')
  const timers = useRef([])

  const play = useCallback((steps) => {
    timers.current.forEach(clearTimeout)
    timers.current = steps.map(([ms, step]) => setTimeout(step, ms))
  }, [])
  const waitForDecision = useCallback(() => play([[900, () => setLit(1)], [2900, () => setLit(2)]]), [play])

  useEffect(() => {
    waitForDecision()
    return () => play([])
  }, [waitForDecision, play])

  const next = () => {
    setIndex((i) => (i + 1) % DRAFTS.length)
    setStamp(null)
    setLit(0)
    waitForDecision()
  }

  const approve = () => {
    if (stamp) return
    if (!sending) return setMessage('Sending is off, so nothing goes out. Turn it on under "Your control".')
    if (DRAFTS[index].block) return setMessage('The system refuses this one: there is no recorded reason to contact them. Send it back.')
    setStamp('Approved')
    setMessage('Approved. Only now does it go out, and your CRM keeps the record.')
    setLit(3)
    play([[1300, () => setLit(4)], [3000, next]])
  }

  const sendBack = () => {
    if (stamp) return
    setStamp('Sent back')
    setMessage('Sent back. The AI writes it again with your note.')
    setLit(1)
    play([[2000, next]])
  }

  return { draft: DRAFTS[index], place: `${index + 1} of ${DRAFTS.length}`, lit, stamp, message, approve, sendBack }
}
