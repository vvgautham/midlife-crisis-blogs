"use client";
import { useEffect, useState } from "react";
export default function Reader({ slug }: { slug: string }) {
  const [size, setSize] = useState(19), [paper, setPaper] = useState(false), [focus, setFocus] = useState(false);
  const [wide, setWide] = useState(false);
  const [saved, setSaved] = useState(false), [progress, setProgress] = useState(0);
  useEffect(() => {
    try { setSize(Number(localStorage.getItem("size")) || 19); setPaper(localStorage.getItem("paper") === "1"); setSaved(localStorage.getItem("mark:" + slug) === "1"); } catch {}
    const scroll = () => setProgress(scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setFocus(false);
    addEventListener("scroll", scroll); addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", scroll); removeEventListener("keydown", esc); document.body.className = ""; delete document.body.dataset.theme; };
  }, [slug]);
  useEffect(() => { document.body.style.setProperty("--size", size + "px"); document.body.dataset.theme = paper ? "paper" : ""; document.body.classList.toggle("focus", focus); }, [size, paper, focus]);
  const keep = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
  return (<><progress value={progress} aria-label="Reading progress" /><div className="tools">
    <button onClick={() => { const s = Math.max(15, size - 2); setSize(s); keep("size", String(s)); }}>Smaller text</button>
    <button onClick={() => { const s = Math.min(27, size + 2); setSize(s); keep("size", String(s)); }}>Larger text</button>
    <button onClick={() => { setPaper(!paper); keep("paper", paper ? "0" : "1"); }}>{paper ? "Dark theme" : "Paper theme"}</button>
    <button onClick={() => { setWide(!wide); document.body.classList.toggle("wide"); }}>{wide ? "Narrow column" : "Wide column"}</button>
    <button onClick={() => setFocus(!focus)}>{focus ? "Exit focus" : "Focus mode"}</button>
    <button onClick={() => { setSaved(!saved); keep("mark:" + slug, saved ? "0" : "1"); }}>{saved ? "Bookmarked" : "Bookmark"}</button>
  </div></>);
}
