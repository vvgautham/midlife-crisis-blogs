import Link from "next/link";
import Tracks from "./Tracks";
export default function Listening() {
  return (<><section className="banner" style={{ backgroundImage: "linear-gradient(#10131899,var(--bg)),url('https://images.unsplash.com/photo-1643287146701-93c795880dda?auto=format&fit=crop&w=2000&q=70')" }}><h1>The Listening Room</h1><p>Pick a sound. It stays with you as you read.</p></section>
    <p className="row"><Link href="/listening-room/piano">Piano</Link><Link href="/listening-room/ambient">Ambient</Link><Link href="/listening-room/nature">Nature</Link></p><Tracks /></>);
}
