import Link from "next/link";
import Markdown from "react-markdown";
import { notFound } from "next/navigation";
import { publicDb, image, day } from "../../../lib/db";
import Reader from "./Reader";
export const revalidate = 60;
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: a } = await publicDb().from("articles").select("*, media(path)").eq("slug", slug).maybeSingle();
  if (!a) notFound();
  const { data: more } = await publicDb().from("articles").select("id,slug,title").neq("id", a.id).limit(3);
  return (<article className="prose"><h1>{a.title}</h1><p>{a.subtitle}</p>
    <p className="muted">{a.author}, {day(a.published_at)}, {a.reading_minutes} min read</p>
    <Reader slug={slug} />{a.media && <img src={image(a.media.path)} alt="" />}<Markdown>{a.body}</Markdown><h2>Keep reading</h2>{more?.map(m => <p key={m.id}><Link href={`/journal/${m.slug}`}>{m.title}</Link></p>)}</article>);
}
