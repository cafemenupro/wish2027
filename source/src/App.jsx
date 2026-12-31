import { useEffect, useState } from 'react'
import Fireworks from './Fireworks'
import Farm from './Farm'
import Sky from './Sky'
import logo from './assets/logo.png'
import { COMPANY as C, WISHES, VARIETIES, MORE } from './config'
import { startSound } from './audio'

export default function App() {
  const [step, setStep] = useState(3) // 3-2-1 काउंटडाउन, 0 = लोगो, -1 = वेबसाइट
  const intro = step >= 0
  useEffect(() => {
    if (step < 0) return
    const t = setTimeout(() => setStep(step - 1), step ? 800 : 3600); return () => clearTimeout(t)
  }, [step])
  useEffect(() => {
    let active = true
    let pending = false
    let retry = false
    const start = () => {
      if (pending) { retry = true; return }
      pending = true
      retry = false
      startSound().then(running => {
        if (running && active) {
          window.removeEventListener('pointerdown', start)
          window.removeEventListener('keydown', start)
        }
      }).catch(error => console.error('Unable to start background music:', error)).finally(() => {
        pending = false
        if (retry && active) start()
      })
    }
    window.addEventListener('pointerdown', start)
    window.addEventListener('keydown', start)
    start()
    return () => {
      active = false
      window.removeEventListener('pointerdown', start)
      window.removeEventListener('keydown', start)
    }
  }, [])
  useEffect(() => { // स्क्रॉल करने पर एनिमेशन
    if (intro) return
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [intro])
  return (
    <>
      <Sky />
      <Fireworks />
      {intro ? (
        <div className="intro" onClick={() => setStep(-1)}>
          {step > 0 ? <span className="count" key={step}>{step}</span> : (
            <>
              <div className="badge big"><span className="rays" /><img src={logo} alt="RJ Bio Seeds" /></div>
              <p className="gold">आर जे बायोसीड्स प्रा. लि.</p>
              <p className="sub">की ओर से…</p>
            </>
          )}
        </div>
      ) : (
        <main>
          <header className="hero">
            <div className="badge"><span className="rays" /><img src={logo} alt="RJ Bio Seeds" /></div>
            <h1 aria-label="Happy New Year 2027">
              <span className="hny">{'Happy New Year'.split('').map((ch, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }}>{ch === ' ' ? '\u00a0' : ch}</i>)}</span>
              <span className="year">{'2027'.split('').map((d, i) => <b key={i} style={{ animationDelay: `${i * 0.15}s` }}>{d}</b>)}</span>
            </h1>
            <div className="wishes">
              {WISHES.map((w, i) => (
                <article key={w.lang} lang={w.lang} style={{ animationDelay: `${0.4 + i * 0.9}s` }}>
                  <h2>{w.title}</h2><p>{w.text}</p>
                </article>
              ))}
            </div>
          </header>
          <div className="marquee" aria-hidden="true"><div>{'✨ Happy New Year 2027 ✨ नव वर्ष की शुभकामनाएँ ✨ नूतन वर्षाभिनंदन '.repeat(6)}</div></div>
          <Farm />
          <section className="band message reveal">
            <h2>हमारे किसान भाई-बहनों के नाम</h2>
            <p>बीते साल आपने धूप, बारिश और हर चुनौती के बीच देश की थाली भरी। आपका भरोसा ही हमारी सबसे बड़ी फसल है। नए साल में भी शुद्ध बीज और सच्चे साथ के साथ हम आपके साथ खड़े हैं।</p>
          </section>
          <section className="reveal">
            <h2>हमारी धान की किस्में</h2>
            <div className="grid">{VARIETIES.map(([n, d]) => <div className="card" key={n} style={{ transitionDelay: `${VARIETIES.findIndex(v => v[0] === n) * 0.08}s` }}><h3>RJ {n}</h3><p>{d}</p></div>)}</div>
            <ul className="chips">{MORE.map(n => <li key={n}>{n}</li>)}</ul>
            <small>अवधि और उपज मिट्टी, मौसम और फसल प्रबंधन के अनुसार बदल सकती है।</small>
          </section>
          <section className="contact reveal">
            <h2>{C.name}</h2>
            <p className="tag">{C.tagline}</p>
            <p>📍 <b>Head Office:</b> {C.address}</p>
            <p>📞 {C.phones.map(([l, n]) => <a key={n} href={`tel:${n}`}>{l}</a>)}</p>
            <p>✉️ <a href={`mailto:${C.email}`}>{C.email}</a></p>
            <ul className="chips">{C.social.map(s => <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.label}: {s.name}</a> : `${s.label}: ${s.name}`}</li>)}</ul>
          </section>
          <footer className="reveal">
            <img src={logo} alt="" />
            <h2>{C.nameEn} की तरफ़ से<br />आप सभी को <em>Happy New Year 2027!</em></h2>
          </footer>
        </main>
      )}
    </>
  )
}
