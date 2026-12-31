import { useEffect, useRef } from 'react'
import { boom } from './audio'
const COLORS = [45, 330, 190, 120, 275, 15, 210]
export default function Fireworks() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W, H, raf, lastRocket = 0, mobile = false, sparkLimit = 2600, rockets = [], sparks = [], flashes = []
    const size = () => {
      W = innerWidth; H = innerHeight
      mobile = W <= 700
      sparkLimit = mobile ? 700 : 2600
      const d = Math.min(devicePixelRatio || 1, mobile ? 1 : 2)
      c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0)
    }
    size(); addEventListener('resize', size)
    const pick = () => COLORS[Math.random() * COLORS.length | 0]
    const add = (px, py, vx, vy, hue, life = 1, g = 0.045, lum = 62) => {
      if (sparks.length < sparkLimit) sparks.push({ x: px, y: py, vx, vy, hue, life, g, lum, decay: 0.009 + Math.random() * 0.009 })
    }
    const ring = (px, py, n, speed, hue, random) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283, v = random ? speed * Math.sqrt(Math.random()) : speed
        add(px, py, Math.cos(a) * v, Math.sin(a) * v, hue + Math.random() * 20)
      }
    }
    const explode = r => {
      const k = Math.min(1.25, Math.max(0.65, W / 900)), hue = r.hue
      flashes.push({ x: r.x, y: r.y, hue, a: 0.5 })
      if (r.type === 0) ring(r.x, r.y, 140, 7 * k, hue, true)
      else if (r.type === 1) { ring(r.x, r.y, 70, 6.5 * k, hue); ring(r.x, r.y, 40, 3.5 * k, pick()) }
      else if (r.type === 2) for (let i = 0; i < 110; i++) { // सुनहरी झालर
        const a = Math.random() * 6.283, v = Math.random() * 5 * k
        add(r.x, r.y, Math.cos(a) * v, Math.sin(a) * v - 1, 42, 1.7, 0.035, 70)
      }
      else { ring(r.x, r.y, 60, 5 * k, hue, true); for (let j = 0; j < 4; j++) ring(r.x + (Math.random() - .5) * 150, r.y + (Math.random() - .5) * 110, 26, 2.6, pick(), true) }
      boom()
    }
    const launch = (tx = W * (0.08 + Math.random() * 0.84), ty = H * (0.08 + Math.random() * 0.42)) => {
      if (rockets.length < (mobile ? 4 : 9)) rockets.push({ x: tx + (Math.random() - .5) * 80, y: H + 10, tx, ty, hue: pick(), type: Math.random() * 4 | 0 })
    }
    const click = e => { if (!e.target.closest('a,button')) launch(e.clientX, e.clientY) }
    addEventListener('pointerdown', click)
    const start = performance.now()
    const frame = t => {
      const time = t - start, grand = time < 14000 || time % 16000 < 3500
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(0, 0, W, H)
      x.globalCompositeOperation = 'lighter'
      const launchInterval = mobile ? (grand ? 520 : 1100) : (grand ? 230 : 750)
      if (!calm && t - lastRocket > launchInterval) { launch(); if (grand && Math.random() < (mobile ? .2 : .5)) launch(); lastRocket = t }
      if (!calm && time < 9000) { // दोनों कोनों में अनार और बीच में चकरी
        for (const ax of [W * 0.08, W * 0.92]) for (let i = 0; i < 5; i++)
          add(ax, H - 4, (Math.random() - .5) * 3.2, -(5 + Math.random() * 7), 35 + Math.random() * 20, .9, .2, 68)
        for (let i = 0; i < 4; i++) { const a = t / 70 + i * 1.571; add(W / 2 + Math.cos(a) * 16, H - 60 + Math.sin(a) * 16, -Math.sin(a) * 4, Math.cos(a) * 4, (t / 8) % 360, .55, .02) }
      }
      rockets = rockets.filter(r => {
        r.x += (r.tx - r.x) * 0.05; r.y -= Math.max(5, (r.y - r.ty) * 0.045)
        x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(r.x, r.y, 2.6, 0, 6.3); x.fill()
        add(r.x, r.y, (Math.random() - .5), Math.random() * 1.5, 40, .4)
        if (r.y > r.ty + 4) return true
        explode(r); return false
      })
      flashes = flashes.filter(f => {
        const g = x.createRadialGradient(f.x, f.y, 0, f.x, f.y, 150)
        g.addColorStop(0, `hsla(${f.hue},100%,70%,${f.a})`); g.addColorStop(1, 'transparent')
        x.fillStyle = g; x.fillRect(f.x - 150, f.y - 150, 300, 300)
        f.a -= 0.05; return f.a > 0
      })
      x.lineCap = 'round'; x.lineWidth = 2.2
      sparks = sparks.filter(p => {
        const ox = p.x, oy = p.y
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.975; p.vy *= 0.975; p.life -= p.decay
        if (p.life <= 0) return false
        const twinkle = p.life < 0.35 && Math.random() < 0.4
        x.strokeStyle = `hsla(${p.hue},100%,${twinkle ? 92 : p.lum}%,${Math.min(p.life, 1)})`
        x.beginPath(); x.moveTo(ox, oy); x.lineTo(p.x, p.y); x.stroke()
        return true
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointerdown', click) }
  }, [])
  return <canvas ref={ref} className="fireworks" aria-hidden="true" />
}
