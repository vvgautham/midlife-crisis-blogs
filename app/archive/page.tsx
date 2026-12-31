import Link from "next/link";
import { publicDb, day } from "../../lib/db";
export default async function Archive({ searchParams }: { searchParams: Promise<{ q?: string; sort?: string }> }) {
  const { q, sort } = await searchParams;
  let query = publicDb().from("articles").select("id,slug,title,published_at,reading_minutes");
  if (q) query = query.textSearch("search", q, { type: "websearch" });
  const { data } = await query.order(sort === "short" ? "reading_minutes" : "published_at", { ascending: sort === "short" || sort === "old" });
  return (<><h1>Archive</h1><form className="row"><input name="q" defaultValue={q} placeholder="Search" aria-label="Search" /><select name="sort" defaultValue={sort} aria-label="Sort"><option value="">Newest</option><option value="old">Oldest</option><option value="short">Shortest read</option></select><button>Search</button></form>
    {data?.map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}>{a.title}<br /><span className="muted">{day(a.published_at)}, {a.reading_minutes} min</span></Link>)}{!data?.length && <p>No essays found.</p>}</>);
}
