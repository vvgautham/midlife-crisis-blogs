import { redirect } from "next/navigation";
import { publicDb } from "../../lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  const { data } = await publicDb().from("articles").select("slug");
  redirect(data?.length ? `/journal/${data[Math.floor(Math.random() * data.length)].slug}` : "/journal");
}
