"use client";
import { useEffect, useState } from "react";
const qs = ["What are you pretending not to know?", "Which habit is quietly becoming your character?", "What would you keep if you could keep only one memory?", "Is being understood the same as being agreed with?", "When did you last change your mind, and why?", "What does a good ordinary day contain?", "Who benefits from your hurry?"];
export default function Daily() {
  const [today, setToday] = useState(0), [back, setBack] = useState(0), [copied, setCopied] = useState(false);
  useEffect(() => setToday(Math.floor((Date.now() + 19800000) / 86400000)), []);
  const q = qs[(today - back + qs.length * 100) % qs.length];
  return (<section className="thought"><p>{back ? `${back} day${back > 1 ? "s" : ""} ago` : "Today"}</p><h1>{q}</h1><p className="row">
    <button onClick={() => { setBack(Math.min(6, back + 1)); setCopied(false); }}>Previous</button>
    <button disabled={!back} onClick={() => { setBack(back - 1); setCopied(false); }}>Next</button>
    <button onClick={() => navigator.clipboard.writeText(q).then(() => setCopied(true))}>{copied ? "Copied" : "Copy question"}</button></p></section>);
}
