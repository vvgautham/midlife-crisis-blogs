import { publicDb } from "../../lib/db";
import Saved from "./Saved";
export const revalidate = 60;
export default async function Room() {
  const { data } = await publicDb().from("articles").select("slug,title");
  return (<><h1>Your Reading Room</h1><p className="muted">Saved on this device only.</p><Saved all={data ?? []} /></>);
}
