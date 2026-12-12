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

export function bark() {
  if (!enabled) return;
  for (let i = 0; i < 2; i++) {
    const o = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime + 0.24 * i;
    o.type = "triangle";
    o.frequency.setValueAtTime(i ? 340 : 260, t);
    o.frequency.exponentialRampToValueAtTime(i ? 132 : 99, t + 0.16);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.071, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    o.connect(gain);
    gain.connect(vol);
    o.start(t);
    o.stop(t + 0.26);
  }
}

// A plucked string phrase follows the feast, independent of the action clock.
let nextNote = 0,
  beat = 0;
const melody = [0, 7, 12, 14, 15, 14, 12, 7, 5, 7, 10, 7, 5, 3, 2, 0];
export function lyre(playing: boolean) {
  if (!playing || !enabled) {
    beat = 0;
    nextNote = 0;
    return;
  }
  const now = ctx.currentTime;
  if (now < nextNote) return;
  const pitch = 196 * 2 ** (melody[beat] / 12);
  nextNote = now + (beat % 4 === 3 ? 0.78 : 0.37);
  beat = (beat + 1) % melody.length;
  for (const harmonic of [1, 2, 3]) {
    const string = ctx.createOscillator(),
      envelope = ctx.createGain();
    string.frequency.value = pitch * harmonic;
    envelope.gain.setValueAtTime(0.00001, now);
    envelope.gain.linearRampToValueAtTime(
      0.058 / (harmonic * harmonic),
      now + 0.012,
    );
    envelope.gain.exponentialRampToValueAtTime(0.00001, now + 1.6 / harmonic);
    string.connect(envelope);
    envelope.connect(vol);
    string.start(now);
    string.stop(now + 1.7 / harmonic);
  }
}

// Brief inharmonic ringing when Eurycleia tips the bronze basin.
export function bronze() {
  if (!enabled) return;
  const now = ctx.currentTime;
  for (const [frequency, volume, decay] of [
    [398, 0.105, 1.17],
    [679, 0.055, 0.71],
    [1129, 0.028, 0.37],
    [1851, 0.015, 0.24],
  ]) {
    const ring = ctx.createOscillator(),
      amp = ctx.createGain();
    ring.frequency.value = frequency;
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(volume, now + 0.009);
    amp.gain.exponentialRampToValueAtTime(0.00001, now + decay);
    ring.connect(amp);
    amp.connect(vol);
    ring.start(now);
    ring.stop(now + decay);
  }
}

export function thunder() {
  if (!enabled) return;
  const noise = ctx.createBuffer(
    1,
    Math.round(ctx.sampleRate * 2.25),
    ctx.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(),
    low = ctx.createBiquadFilter(),
    gain = ctx.createGain(),
    t = ctx.currentTime;
  src.buffer = noise;
  low.type = "lowpass";
  low.frequency.setValueAtTime(540, t);
  low.frequency.exponentialRampToValueAtTime(114, t + 0.64);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.45, t + 0.046);
  gain.gain.linearRampToValueAtTime(0.16, t + 0.26);
  gain.gain.linearRampToValueAtTime(0.39, t + 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  src.connect(low);
  low.connect(gain);
  gain.connect(vol);
  src.start();
}
