import { redirect } from "next/navigation";
import { publicDb } from "../../lib/db";
async function send(f: FormData) {
  "use server";
  if (f.get("website")) redirect("/contact?sent=1");
  const { error } = await publicDb().from("contact_messages").insert({ name: String(f.get("name")), email: String(f.get("email")), message: String(f.get("message")) });
  redirect(error ? "/contact?sent=0" : "/contact?sent=1");
}
export default async function Contact({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const { sent } = await searchParams;
  return (<form className="stack prose" action={send}><h1>Write to us</h1>{sent && <p role="status">{sent === "1" ? "Message sent." : "Message not sent. Please try again."}</p>}
    <input name="name" placeholder="Name" maxLength={100} required /><input name="email" type="email" placeholder="Email" maxLength={200} required /><textarea name="message" rows={6} placeholder="Message" maxLength={5000} required />
    <input name="website" tabIndex={-1} autoComplete="off" hidden /><button>Send message</button></form>);
}
