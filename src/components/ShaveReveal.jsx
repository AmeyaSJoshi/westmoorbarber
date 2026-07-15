import { useEffect, useRef, useState } from 'react'
import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

const HAIR_SHADES = ['#3a332b', '#4a4238', '#2c2620', '#57503f']

// Interactive scratch-off themed as clippers: a canvas of "hair"
// covers the message; dragging shaves it away, clippings fall as
// you go. The message underneath is real DOM text, so screen
// readers and SEO see it without touching the canvas.
export default function ShaveReveal() {
  const stripRef = useRef(null)
  const canvasRef = useRef(null)
  const drag = useRef({ drawing: false, lx: 0, ly: 0, shaved: 0, bits: 0, sinceBit: 0 })
  const [done, setDone] = useState(false)

  const paintHair = () => {
    const strip = stripRef.current
    const canvas = canvasRef.current
    if (!strip || !canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = strip.clientWidth
    const h = strip.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#241f1a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < (w * h) / 20; i++) {
      const x = Math.random() * w
      const y = Math.random() * h
      const len = 5 + Math.random() * 9
      const a = Math.random() * Math.PI
      ctx.strokeStyle = HAIR_SHADES[i % HAIR_SHADES.length]
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(
        x + Math.cos(a) * len * 0.5,
        y + Math.sin(a) * len * 0.5 + 2,
        x + Math.cos(a) * len,
        y + Math.sin(a) * len,
      )
      ctx.stroke()
    }
    ctx.globalCompositeOperation = 'destination-out'
    drag.current.shaved = 0
  }

  useEffect(() => {
    paintHair()
    // Hair grows back if the window is resized mid-shave. Barbering!
    const onResize = () => {
      if (!done) paintHair()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [done])

  const dropClipping = (x, y) => {
    const strip = stripRef.current
    if (!strip || drag.current.bits > 40) return
    drag.current.bits++
    const bit = document.createElement('span')
    bit.className = 'hair-bit'
    bit.style.left = `${x + (Math.random() * 24 - 12)}px`
    bit.style.top = `${y + (Math.random() * 10 - 5)}px`
    bit.style.setProperty('--hr', `${Math.random() * 180}deg`)
    strip.appendChild(bit)
    bit.addEventListener('animationend', () => {
      bit.remove()
      drag.current.bits--
    })
  }

  const shaveTo = (x, y) => {
    const s = drag.current
    const ctx = canvasRef.current.getContext('2d')
    ctx.lineWidth = 36
    ctx.lineCap = 'round'
    ctx.strokeStyle = 'rgba(0,0,0,1)'
    ctx.beginPath()
    ctx.moveTo(s.lx, s.ly)
    ctx.lineTo(x, y)
    ctx.stroke()
    const d = Math.hypot(x - s.lx, y - s.ly)
    s.shaved += d
    s.sinceBit += d
    if (s.sinceBit > 34) {
      s.sinceBit = 0
      dropClipping(x, y)
    }
    // A few good passes and we call it clean.
    if (s.shaved > stripRef.current.clientWidth * 2.6) setDone(true)
  }

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }
  const onDown = (e) => {
    e.preventDefault()
    const [x, y] = pos(e)
    Object.assign(drag.current, { drawing: true, lx: x, ly: y })
    canvasRef.current.setPointerCapture?.(e.pointerId)
    shaveTo(x + 0.1, y + 0.1)
  }
  const onMove = (e) => {
    const s = drag.current
    if (!s.drawing) return
    const [x, y] = pos(e)
    shaveTo(x, y)
    s.lx = x
    s.ly = y
  }
  const onUp = () => {
    drag.current.drawing = false
  }

  return (
    <section className="section section-cream shave" id="shave">
      <span className="section-ghost" aria-hidden="true">
        Clip
      </span>
      <div className="container">
        <Reveal>
          <p className="section-kicker">Your Turn</p>
          <h2 className="section-title">Go ahead — take the clippers.</h2>
          <p className="section-intro">
            Click and drag (or swipe) to shave the strip. Don&rsquo;t worry about the mess —
            we&rsquo;ll sweep up.
          </p>
        </Reveal>

        <Reveal>
          <div className={`shave-strip${done ? ' done' : ''}`} ref={stripRef}>
            <div className="shave-under">
              <p>
                Walk-ins welcome <span className="shave-dot">·</span> {business.phoneDisplay}{' '}
                <span className="shave-dot">·</span> Mon–Sat 8:30–8:30
              </p>
            </div>
            <canvas
              ref={canvasRef}
              className="shave-canvas"
              aria-hidden="true"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            />
          </div>
        </Reveal>

        <div className="shave-actions" aria-live="polite">
          {done ? (
            <p className="shave-done-note">Clean. ✂ That&rsquo;s the Westmoor standard.</p>
          ) : (
            <button type="button" className="shave-skip" onClick={() => setDone(true)}>
              No time to shave? We&rsquo;ll sweep it →
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
