import { useEffect, useState } from 'react'

// Short opening curtain — barber stripe + wordmark, wipes up to reveal
// the hero. Plays once per browser session and never for users who
// prefer reduced motion.
export default function IntroCurtain() {
  const [gone, setGone] = useState(
    () =>
      sessionStorage.getItem('wb-intro-seen') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (gone) return
    sessionStorage.setItem('wb-intro-seen', '1')
    const lift = setTimeout(() => setLeaving(true), 1200)
    const remove = setTimeout(() => setGone(true), 2000)
    return () => {
      clearTimeout(lift)
      clearTimeout(remove)
    }
  }, [gone])

  if (gone) return null

  return (
    <div className={`intro${leaving ? ' leaving' : ''}`} aria-hidden="true">
      <div className="intro-stripe" />
      <p className="intro-name">Westmoor</p>
      <p className="intro-sub">Barber Style Shop · Est. 1963</p>
    </div>
  )
}
