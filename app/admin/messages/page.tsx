import { requireAdmin } from "../../../lib/db";
export default async function Messages() {
  const { data } = await (await requireAdmin()).from("contact_messages").select("*").order("created_at", { ascending: false });
  return (<><h1>Messages</h1>{data?.map(m => <div className="story" key={m.id}><b>{m.name}</b>, {m.email}<p>{m.message}</p></div>)}{!data?.length && <p>No messages yet.</p>}</>);
}
