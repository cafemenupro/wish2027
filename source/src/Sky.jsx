const rnd = (i, m) => (i * 9301 + 49297) % 233280 / 233280 * m
export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {Array.from({ length: 90 }, (_, i) => <i key={i} className="star" style={{ left: rnd(i * 7 + 1, 100) + '%', top: rnd(i * 13 + 5, 100) + '%', animationDelay: -rnd(i * 3 + 2, 3) + 's' }} />)}
      {Array.from({ length: 36 }, (_, i) => <i key={'c' + i} className="confetti" style={{ left: rnd(i * 11 + 3, 100) + '%', background: `hsl(${i * 47 % 360} 95% 60%)`, animationDelay: -rnd(i * 5 + 1, 9) + 's', animationDuration: 6 + rnd(i * 17 + 9, 6) + 's' }} />)}
    </div>
  )
}
