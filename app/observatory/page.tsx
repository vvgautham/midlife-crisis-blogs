"use client";
import { useEffect, useRef, useState } from "react";
const finds = ["Light from the Sun takes about eight minutes to reach you.", "Thought experiment: if every plank of a ship is replaced, is it the same ship?", "Octopuses have three hearts.", "Question: what would you do differently if nobody could ever know?", "A day on Venus is longer than its year.", "Observation: we remember how a book felt longer than what it said."];
export default function Observatory() {
  const ref = useRef<HTMLCanvasElement>(null), [find, setFind] = useState("Touch the sky to discover something.");
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!; let px = 0, py = 0, frame = 0;
    const stars = Array.from({ length: 260 }, () => ({ a: Math.random(), b: Math.random(), z: Math.random() }));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (t: number) => {
      c.width = c.clientWidth; c.height = c.clientHeight;
      for (const s of stars) { x.fillStyle = `rgba(240,237,229,${0.3 + s.z * 0.7})`; x.beginPath(); x.arc((s.a * c.width + t * s.z * 0.008 + px * s.z) % c.width, s.b * c.height + py * s.z, s.z * 1.8, 0, 7); x.fill(); }
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    c.onpointermove = e => { px = e.offsetX / 30; py = e.offsetY / 30; };
    return () => cancelAnimationFrame(frame);
  }, []);
  const next = () => setFind(f => { const rest = finds.filter(q => q !== f); return rest[Math.floor(Math.random() * rest.length)]; });
  return (<><h1>The Observatory</h1><div className="sky-wrap"><canvas ref={ref} onClick={next} /><p aria-live="polite">{find}</p></div><p className="row"><button onClick={next}>Discover something</button><a href="/daily-thought">Today’s question</a></p></>);
}
