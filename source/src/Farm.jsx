const Farmer = ({ x, y, s = 1, shirt, turban, woman }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="hop">
      {!woman && <path d="M-14 40h11l3-30h-8zM4 10l3 30h11l-6-30z" fill="#f5f0e1" />}
      <path d={woman ? 'M-13-22h26l13 62h-52z' : 'M-17-22h34l5 40h-44z'} fill={shirt} />
      <path className="wave" d="M14-16l22-22" stroke="#b97a4b" strokeWidth="8" strokeLinecap="round" />
      <path d="M-15-16l-13 24" stroke="#b97a4b" strokeWidth="8" strokeLinecap="round" />
      <circle cy="-36" r="13" fill="#c98a58" />
      <path d={woman ? 'M-15-34q0-24 15-22t15 22l4 26-9-8q2-28-10-28t-11 16z' : 'M-15-40q2-20 17-18t14 16q-16-8-31 2z'} fill={turban} />
      <path d="M-5-33q5 6 11 0" stroke="#5a2d14" strokeWidth="2" fill="none" />
    </g>
  </g>
)
export default function Farm() {
  return (
    <svg className="farm" viewBox="0 0 800 320" preserveAspectRatio="xMidYMax slice" role="img" aria-label="खेत में खुशी मनाते किसान">
      <circle className="sun" cx="400" cy="150" r="80" fill="#ffb020" />
      <path d="M0 160q200-70 420-10t380-20v190H0z" fill="#8bc34a" />
      <path d="M0 210q220-50 440 0t360-10v120H0z" fill="#4c9a2a" />
      <path d="M0 260q200-30 400 0t400-5v65H0z" fill="#e0a82e" />
      {Array.from({ length: 54 }, (_, i) => (
        <g key={i} transform={`translate(${i * 15 + 4} ${300 + (i % 3) * 8})`}>
          <g className="sway" style={{ animationDelay: `${(i % 7) * -0.4}s` }}>
            <path d="M0 20q-2-30 8-48" stroke="#8a6d12" strokeWidth="2.5" fill="none" />
            <path d="M8-28q12 2 12 20" stroke="#ffd54a" strokeWidth="6" strokeDasharray="1 6" strokeLinecap="round" fill="none" />
          </g>
        </g>
      ))}
      <Farmer x={250} y={240} shirt="#e65100" turban="#d81b60" />
      <Farmer x={400} y={232} s={1.1} shirt="#8e24aa" turban="#c62828" woman />
      <Farmer x={550} y={240} shirt="#1565c0" turban="#ff9800" />
    </svg>
  )
}
