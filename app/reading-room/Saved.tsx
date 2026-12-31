"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function Saved({ all }: { all: { slug: string; title: string }[] }) {
  const [saved, setSaved] = useState<typeof all>([]);
  useEffect(() => { try { setSaved(all.filter(a => localStorage.getItem("mark:" + a.slug) === "1")); } catch {} }, [all]);
  return saved.length ? <>{saved.map(a => <Link className="story" key={a.slug} href={`/journal/${a.slug}`}><h2>{a.title}</h2></Link>)}</> : <p>No bookmarks yet. Open an essay and press Bookmark.</p>;
}
