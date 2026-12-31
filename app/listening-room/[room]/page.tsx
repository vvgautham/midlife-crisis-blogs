import { notFound } from "next/navigation";
import Tracks from "../Tracks";
const rooms: Record<string, [string, string]> = { piano: ["The piano room", "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=2000&q=70"], ambient: ["Ambient hall", "https://images.unsplash.com/photo-1484319316611-467ad82fa3ac?auto=format&fit=crop&w=2000&q=70"], nature: ["Out of doors", "https://images.unsplash.com/photo-1631816591249-ba33dde81a23?auto=format&fit=crop&w=2000&q=70"] };
export default async function Room({ params }: { params: Promise<{ room: string }> }) {
  const { room } = await params, r = rooms[room]; if (!r) notFound();
  return (<><section className="banner" style={{ backgroundImage: `linear-gradient(#10131899,var(--bg)),url("${r[1]}")` }}><h1>{r[0]}</h1></section><Tracks room={room} /></>);
}
