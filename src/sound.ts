// Filtered surf with a slow, overlapping swell and occasional bird calls.
let ctx: AudioContext, vol: GainNode, sea: GainNode;
let enabled = false;
function init() {
  ctx = new AudioContext();
  vol = ctx.createGain();
  vol.gain.value = 0;
  vol.connect(ctx.destination);
  sea = ctx.createGain();
  sea.gain.value = 0.15;
  sea.connect(vol);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  for (let i = 0; i < 2; i++) {
    const src = ctx.createBufferSource(),
      lp = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    src.playbackRate.value = 1 + i * 0.15;
    lp.frequency.value = 420 + i * 750;
    src.connect(lp);
    lp.connect(gain);
    gain.connect(sea);
    gain.gain.value = 0.39;
    const swell = ctx.createOscillator(),
      amt = ctx.createGain();
    swell.frequency.value = 0.127 + i * 0.06;
    amt.gain.value = 0.274;
    swell.connect(amt);
    amt.connect(gain.gain);
    swell.start();
    src.start();
  }
  setInterval(() => {
    if (!enabled || document.hidden) return;
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime + 0.19 * i;
      o.frequency.setValueAtTime(1920 + i * 150, t);
      o.frequency.exponentialRampToValueAtTime(3050, t + 0.085);
      g.gain.setValueAtTime(0.00001, t);
      g.gain.linearRampToValueAtTime(0.012, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.00001, t + 0.135);
      o.connect(g);
      g.connect(vol);
      o.start(t);
      o.stop(t + 0.16);
    }
  }, 12700);
}
export function toggle() {
  if (!ctx) init();
  enabled = !enabled;
  ctx.resume();
  vol.gain.setTargetAtTime(enabled ? 0.8 : 0, ctx.currentTime, 0.18);
  return enabled;
}
export function distanceToSea(x: number) {
  if (ctx && enabled)
    sea.gain.setTargetAtTime(
      0.045 + 0.15 * Math.exp(-0.16 * Math.max(x, 0)),
      ctx.currentTime,
      0.16,
    );
}

// The same two notes each time Odysseus calls Argos.
export function whistle() {
  if (!enabled) return;
  for (let i = 0; i < 2; i++) {
    const o = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime + 0.24 * i;
    o.frequency.setValueAtTime(i ? 1150 : 980, t);
    o.frequency.exponentialRampToValueAtTime(i ? 865 : 1300, t + 0.16);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.071, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    o.connect(gain);
    gain.connect(vol);
    o.start(t);
    o.stop(t + 0.26);
  }
}
