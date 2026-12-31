import Link from "next/link";
import { publicDb, day } from "../../lib/db";
export default async function Journal({ searchParams }: { searchParams: Promise<{ q?: string; c?: string }> }) {
  const { q, c } = await searchParams, db = publicDb();
  const { data: cats } = await db.from("categories").select("*").order("position");
  let query = db.from("articles").select("*").order("published_at", { ascending: false });
  if (q) query = query.textSearch("search", q, { type: "websearch" });
  if (c) query = query.eq("category_id", c);
  const { data } = await query;
  return (<><h1>Journal</h1>
    <form className="tools"><input name="q" defaultValue={q} placeholder="Search essays" aria-label="Search essays" />
      <select name="c" defaultValue={c} aria-label="Category"><option value="">All categories</option>{cats?.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      <button>Search</button></form>
    {data?.map(a => <Link key={a.id} className="story" href={`/journal/${a.slug}`}><h2>{a.title}</h2><span className="muted">{day(a.published_at)}</span></Link>)}
    {!data?.length && <p>No essays found. Try another word or category.</p>}
  </>);
}
