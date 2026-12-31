"use client";
import { useEffect, useRef, useState } from "react";
const tracks = ["Soft piano", "Rain", "Ocean waves", "Night wind", "Deep drone"];
export default function Player() {
  const [track, setTrack] = useState(0), [on, setOn] = useState(false), [vol, setVol] = useState(0.4);
  const gain = useRef<GainNode | null>(null), ctx = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const c = new AudioContext(), g = c.createGain(); ctx.current = c; gain.current = g; g.gain.value = vol; g.connect(c.destination);
    let timer: ReturnType<typeof setInterval> | undefined;
    const tone = (f: number, level: number, length?: number) => {
      const o = c.createOscillator(), e = c.createGain(); o.frequency.value = f; o.connect(e); e.connect(g);
      e.gain.setValueAtTime(level, c.currentTime);
      if (length) e.gain.exponentialRampToValueAtTime(0.001, c.currentTime + length);
      o.start(); if (length) o.stop(c.currentTime + length);
    };
    if (track === 0) { const play = () => tone([220, 261.6, 293.7, 329.6, 392, 440][Math.floor(Math.random() * 6)], 0.3, 4); play(); timer = setInterval(play, 1600); }
    else if (track === 4) { tone(65, 0.3); tone(98, 0.15); tone(130.5, 0.08); }
    else {
      const buf = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), swell = c.createGain(); s.buffer = buf; s.loop = true;
      f.type = "lowpass"; f.frequency.value = [0, 3500, 600, 300][track]; swell.gain.value = 0.4;
      s.connect(f); f.connect(swell); swell.connect(g); s.start();
      if (track > 1) { const l = c.createOscillator(), a = c.createGain(); l.frequency.value = 0.12; a.gain.value = 0.25; l.connect(a); a.connect(swell.gain); l.start(); }
    }
    return () => { clearInterval(timer); c.close(); };
  }, [on, track]);
  useEffect(() => { const pick = (e: Event) => { setTrack((e as CustomEvent).detail); setOn(true); }; addEventListener("play-track", pick); return () => removeEventListener("play-track", pick); }, []);
  useEffect(() => { if (gain.current) gain.current.gain.value = vol; }, [vol]);
  return (<aside className="player" aria-label="Listening Room player">
    <button onClick={() => setOn(!on)}>{on ? "Pause" : "Play"}</button>
    <select aria-label="Track" value={track} onChange={e => setTrack(Number(e.target.value))}>{tracks.map((t, i) => <option key={t} value={i}>{t}</option>)}</select>
    <input type="range" aria-label="Volume" min="0" max="1" step="0.05" value={vol} onChange={e => setVol(Number(e.target.value))} />
  </aside>);
}
