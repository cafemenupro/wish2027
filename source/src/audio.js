// गाना: public/song.mp3 रखें तो वही बजेगा, नहीं तो नीचे की अपनी (original) धुन बजेगी
let ctx, out, timer, file, on = false, step = 0, next = 0
const NOTES = { C4:261.6, D4:293.7, E4:329.6, G4:392, A4:440, C5:523.3, D5:587.3, E5:659.3, G5:784 }
const TUNE = 'C5 . E5 G5 E5 . D5 C5 D5 . E5 D5 C5 A4 G4 . A4 . C5 D5 E5 . G5 E5 D5 C5 D5 E5 C5 . . .'.split(' ')
const BASS = ['C4', 'A4', 'D4', 'G4']
function tone(f, t, len, vol, type = 'triangle') {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len)
  o.connect(g).connect(out); o.start(t); o.stop(t + len)
}
function noise(t, len, vol, freq) {
  const b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2
  const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain()
  s.buffer = b; fl.type = 'lowpass'; fl.frequency.value = freq; g.gain.value = vol
  s.connect(fl).connect(g).connect(out); s.start(t)
}
function schedule() {
  while (next < ctx.currentTime + 0.3) {
    const i = step % TUNE.length
    if (TUNE[i] !== '.') { tone(NOTES[TUNE[i]], next, 0.45, 0.16); tone(NOTES[TUNE[i]] * 2, next, 0.25, 0.03, 'sine') }
    if (i % 4 === 0) { tone(NOTES[BASS[(i / 4) % 4 | 0]] / 2, next, 0.7, 0.14, 'sine'); tone(110, next, 0.12, 0.3, 'sine') }
    if (i % 2 === 1) noise(next, 0.06, 0.12, 6000)
    next += 0.24; step++
  }
}
export function boom() { if (on && ctx) noise(ctx.currentTime, 0.7, 0.35, 900 + Math.random() * 1500) }
export async function startSound() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)()
  if (!out) { out = ctx.createGain(); out.connect(ctx.destination) }
  await ctx.resume()
  on = true
  if (file === undefined) {
    file = new Audio('./song.mp3')
    file.loop = true
  }
  let playingFile = false
  if (file) {
    try { await file.play(); playingFile = true }
    catch (error) { if (error.name !== 'NotAllowedError') file = null }
  }
  if (playingFile) { clearInterval(timer); timer = null }
  else if (!file && !timer) { next = ctx.currentTime + 0.05; timer = setInterval(schedule, 80) }
  return ctx.state === 'running'
}
