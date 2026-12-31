import "./globals.css";
import Link from "next/link";
import Player from "./Player";
export const metadata = { title: "The Midlife Crisis Blogs", description: "A place to get lost in thought." };
const nav = <>{[["/", "Home"], ["/journal", "Journal"], ["/topics/philosophy", "Philosophy"], ["/topics/psychology", "Psychology"], ["/topics/technology", "Technology"], ["/topics/literature", "Literature"], ["/topics/society", "Society"], ["/topics/cinema", "Cinema"], ["/listening-room", "Listen"], ["/observatory", "Observatory"], ["/daily-thought", "Daily thought"], ["/archive", "Archive"], ["/reading-room", "Reading room"], ["/about", "About"], ["/contact", "Contact"]].map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</>;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@500;700&family=Cormorant+Garamond:wght@400;600&family=Inter&display=swap" rel="stylesheet" />
  </head><body>
    <header><b>The Midlife Crisis Blogs</b>{nav}</header>
    <main>{children}</main>
    <footer><p>The internet is loud enough. This is where you slow down.</p><nav className="row">{nav}</nav><p>© The Midlife Crisis</p></footer>
    <Player />
  </body></html>);
}
