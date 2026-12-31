import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../../lib/db";
async function save(f: FormData) {
  "use server";
  const db = await requireAdmin(), get = (k: string) => String(f.get(k) || "");
  const id = get("id"), when = get("published_at");
  const row: Record<string, unknown> = {
    title: get("title"), subtitle: get("subtitle"), body: get("body"), status: get("status"),
    category_id: get("category_id") || null, featured: f.has("featured"),
    published_at: when ? when + "+05:30" : get("status") === "published" ? new Date().toISOString() : null,
  };
  const file = f.get("cover") as File;
  if (file?.size) {
    const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
    const up = await db.storage.from("images").upload(path, file, { contentType: file.type });
    if (up.error) throw up.error;
    const m = await db.from("media").insert({ path }).select("id").single();
    if (m.error) throw m.error;
    row.cover_id = m.data.id;
  }
  if (id === "new") row.slug = (get("title").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "post") + "-" + Date.now().toString(36);
  const { error } = id === "new" ? await db.from("articles").insert(row) : await db.from("articles").update(row).eq("id", id);
  if (error) throw error;
  revalidatePath("/", "layout"); redirect("/admin");
}
async function remove(f: FormData) {
  "use server";
  const db = await requireAdmin();
  const { error } = await db.from("articles").delete().eq("id", String(f.get("id")));
  if (error) throw error;
  revalidatePath("/", "layout"); redirect("/admin");
}
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, db = await requireAdmin();
  const a = id === "new" ? null : (await db.from("articles").select("*").eq("id", id).single()).data;
  const { data: cats } = await db.from("categories").select("*").order("position");
  const local = a?.published_at ? new Date(Date.parse(a.published_at) + 19800000).toISOString().slice(0, 16) : "";
  return (<><form className="stack" action={save}><input type="hidden" name="id" value={id} />
    <input name="title" placeholder="Title" defaultValue={a?.title} required />
    <input name="subtitle" placeholder="Subtitle" defaultValue={a?.subtitle ?? ""} />
    <select name="category_id" defaultValue={a?.category_id ?? ""}><option value="">No category</option>{cats?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
    <label>Cover image (under 4 MB) <input type="file" name="cover" accept="image/jpeg,image/png,image/webp" /></label>
    <textarea name="body" rows={20} placeholder="Write in Markdown" defaultValue={a?.body} />
    <label>Publish time in India (empty means now) <input type="datetime-local" name="published_at" defaultValue={local} /></label>
    <label><input type="checkbox" name="featured" defaultChecked={a?.featured} /> Feature on home page</label>
    <select name="status" defaultValue={a?.status ?? "draft"}><option value="draft">Save as draft</option><option value="published">Publish</option></select>
    <button>Save post</button></form>
    {a && <details><summary>Delete this post</summary><form action={remove}><input type="hidden" name="id" value={id} /><button>Delete permanently</button></form></details>}</>);
}
