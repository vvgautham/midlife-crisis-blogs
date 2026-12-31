import Link from "next/link";
import { notFound } from "next/navigation";
import { publicDb } from "../../../lib/db";
import { topics } from "../../topics";
export const revalidate = 60;
export default async function Topic({ params }: { params: Promise<{ topic: string }> }) {
  const t = topics[(await params).topic]; if (!t) notFound();
  const { data } = await publicDb().from("articles").select("id,slug,title,subtitle,categories!inner(slug)").in("categories.slug", t.slugs);
  return (<><section className="banner" style={{ backgroundImage: `linear-gradient(hsl(${t.hue} 40% 12% / .7), var(--bg)), url("${t.photo}")`, backgroundColor: `hsl(${t.hue} 35% 18%)` }}><h1>{t.name}</h1><p>{t.line}</p></section>
    {data?.map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}><h2>{a.title}</h2><p>{a.subtitle}</p></Link>)}
    {!data?.length && <p className="muted">Nothing on this shelf yet. <Link href="/journal">Browse the whole journal</Link></p>}</>);
}
