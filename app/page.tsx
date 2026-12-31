import Link from "next/link";
import { publicDb, day } from "../lib/db";
export const revalidate = 60;
export default async function Home() {
  const { data } = await publicDb().from("articles").select("*").order("featured", { ascending: false }).order("published_at", { ascending: false }).limit(5);
  return (<>
    <section className="hero"><h1>A place to get lost in thought.</h1>
      <p className="muted">Read something. Discover something. Stay a little longer.</p></section>
    {data?.map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}>
      <h2>{a.title}</h2><p>{a.subtitle}</p><span className="muted">{day(a.published_at)}, {a.reading_minutes} min read</span></Link>)}
    {!data?.length && <p className="muted">The first essay is on its way.</p>}
  </>);
}
