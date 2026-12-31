import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
export const publicDb = () => createClient(url, key);
export async function authDb() {
  const jar = await cookies();
  return createServerClient(url, key, { cookies: {
    getAll: () => jar.getAll(),
    setAll: (list) => { try { list.forEach(c => jar.set(c.name, c.value, c.options)); } catch {} },
  }});
}
export async function requireAdmin() {
  const db = await authDb();
  const { data } = await db.rpc("is_admin");
  if (!data) redirect("/admin/login");
  return db;
}
export const image = (path: string) => path.startsWith("http") ? path : `${url}/storage/v1/object/public/images/${path}`;
export const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });
