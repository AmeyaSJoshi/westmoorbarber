import { useEffect, useState } from 'react'
import { business } from '../data/site.js'

function isOpenNow(now) {
  const { openMinutes, closeMinutes, days } = business.hours
  const minutes = now.getHours() * 60 + now.getMinutes()
  return days.includes(now.getDay()) && minutes >= openMinutes && minutes < closeMinutes
}

// Live open/closed indicator computed from the shop's real hours.
// The dot carries real state, which is the only reason it exists.
export default function OpenStatus() {
  const [open, setOpen] = useState(() => isOpenNow(new Date()))

  // Re-check each minute so it flips at 8:30 without a reload.
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow(new Date())), 60_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className={`open-pill ${open ? 'is-open' : 'is-closed'}`}>
      <span className="open-dot" aria-hidden="true" />
      {open ? 'Open now, closes 8:30 PM' : 'Closed now, back at 8:30 AM'}
    </span>
  )
}
