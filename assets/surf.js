// Three short, irregular waves. Filtered stereo noise only. The audio
// engine handles the envelopes, so a quiet sky needs no animation loop.
export function wash(context, ended) {
  const start = context.currentTime + .05
  const length = 22
  const noise = context.createBuffer(2, Math.ceil(context.sampleRate * 4.7), context.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const samples = noise.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  }

  const air = context.createBufferSource()
  air.buffer = noise
  air.loop = true
  const output = context.createGain()
  output.connect(context.destination)
  const waves = [
    { at: 3.4, rise: 2.1, fall: 2.9, height: .8 },
    { at: 9.7, rise: 2.4, fall: 3.7, height: 1 },
    { at: 16.8, rise: 1.9, fall: 3.3, height: .73 }
  ]
  function swell(t, offset, width) {
    let value = 0
    for (const { at, rise, fall, height } of waves) {
      const x = t - at - offset
      const k = x / (x < 0 ? rise : fall) / width
      value += height * Math.exp(-k * k)
    }
    return value
  }
  function curve(param, sample) {
    const values = Float32Array.from({ length: length * 32 + 1 }, (_, i) => sample(i / 32))
    param.setValueCurveAtTime(values, start, length)
  }
  function layer(low, high, volume) {
    const bass = context.createBiquadFilter()
    bass.type = 'highpass'
    bass.frequency.value = low
    const treble = context.createBiquadFilter()
    treble.type = 'lowpass'
    curve(treble.frequency, high)
    const level = context.createGain()
    curve(level.gain, t => {
      const fade = Math.min(1, t / 1.8, (length - t) / 3)
      return Math.max(0, fade) * volume(t)
    })
    air.connect(bass).connect(treble).connect(level).connect(output)
  }

  // The low surge reaches shore first. The thinner wash follows it back.
  layer(65, t => 210 + 130 * swell(t, -.55, 1), t => .11 + .22 * swell(t, -.48, 1.17))
  layer(260, t => 670 + 1500 * swell(t, .17, .84), t => .028 + .118 * swell(t, 0, .83))
  layer(1580, t => 2600 + 3000 * swell(t, .52, .62), t => .004 + .033 * swell(t, .75, .72))

  air.onended = ended
  air.start(start)
  air.stop(start + length)
  return () => output.gain.setTargetAtTime(0, context.currentTime, .025)
}
