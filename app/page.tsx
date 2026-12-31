import Link from "next/link";
import { publicDb, image, day } from "../lib/db";
export const revalidate = 60;
const questions = ["If nobody remembered today, would it still have mattered?", "Which of your opinions did you choose, and which did you inherit?", "If a perfect copy of you woke up tomorrow, who would keep your promises?"];
export default async function Home() {
  const db = publicDb();
  const { data: posts } = await db.from("articles").select("*, media(path), categories(name)").order("published_at", { ascending: false }).limit(9);
  const { data: cats } = await db.from("categories").select("*").order("position");
  const featured = [...(posts ?? [])].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3);
  return (<>
    <section className="hero"><h1>A place to get lost in thought.</h1>
      <p className="muted">Read something. Discover something. Listen to something. Stay a little longer.</p>
      <p className="row"><Link href="/journal">Start reading</Link><Link href="/listening-room">Set the mood</Link></p></section>
    <h2>Featured writing</h2>
    <div className="features">{featured.map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}>
      {a.media ? <img src={image(a.media.path)} alt="" /> : <div className="sky" />}
      <h3>{a.title}</h3><p>{a.subtitle}</p><span className="muted">{a.categories?.name}, {a.reading_minutes} min read</span></Link>)}</div>
    <h2>Recently published</h2>
    {posts?.slice(0, 5).map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}>{a.title}<br /><span className="muted">{day(a.published_at)}, {a.reading_minutes} min read</span></Link>)}
    <h2>Explore by subject</h2>
    <p className="row">{cats?.map(c => <Link key={c.id} href={`/journal?c=${c.id}`}>{c.name}</Link>)}</p>
    <section className="observatory"><h2>The Observatory</h2>
      <p>A question worth thinking about:</p>
      {questions.map((q, i) => <details key={q}><summary>{["On memory", "On belief", "A thought experiment"][i]}</summary><p className="prose">{q}</p></details>)}
      <p><Link href="/random">Take me to a random essay</Link></p></section>
    <h2>About this place</h2><p className="prose">A quiet corner for essays, questions and sound. <Link href="/about">Read more</Link></p>
  </>);
}
