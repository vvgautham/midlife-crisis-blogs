import Link from "next/link";
import { requireAdmin } from "../../lib/db";
export default async function Admin() {
  const { data } = await (await requireAdmin()).from("articles").select("id,title,status,published_at").order("updated_at", { ascending: false });
  return (<><h1>Your writing</h1><Link href="/admin/edit/new">Write a new post</Link> <Link href="/admin/messages">Read messages</Link>
    {data?.map(a => <Link key={a.id} className="story" href={`/admin/edit/${a.id}`}><h2>{a.title}</h2>
      <span className="muted">{a.status === "draft" ? "Draft" : new Date(a.published_at) > new Date() ? "Scheduled" : "Published"}</span></Link>)}</>);
}
