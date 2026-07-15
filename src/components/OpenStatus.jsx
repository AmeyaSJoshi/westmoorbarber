import { useEffect, useState } from 'react'
import { business } from '../data/site.js'

function isOpenNow(now) {
  const { openMinutes, closeMinutes, days } = business.hours
  const minutes = now.getHours() * 60 + now.getMinutes()
  return days.includes(now.getDay()) && minutes >= openMinutes && minutes < closeMinutes
}

// Live "Open now / Closed" pill computed from the shop's real hours.
export default function OpenStatus() {
  const [open, setOpen] = useState(() => isOpenNow(new Date()))

  // Re-check each minute so the pill flips at 8:30 without a reload.
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow(new Date())), 60_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className={`open-pill ${open ? 'is-open' : 'is-closed'}`}>
      <span className="open-dot" aria-hidden="true" />
      {open ? 'Open now — closes 8:30 PM' : 'Closed now — back Mon–Sat 8:30 AM'}
    </span>
  )
}
