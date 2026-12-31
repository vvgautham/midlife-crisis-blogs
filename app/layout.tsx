import "./globals.css";
import Link from "next/link";
export const metadata = { title: "The Midlife Crisis Blogs", description: "A place to get lost in thought." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    <link href="https://fonts.googleapis.com/css2?family=Inter&family=Newsreader:opsz,wght@6..72,400&display=swap" rel="stylesheet" />
  </head><body>
    <header><b>The Midlife Crisis Blogs</b><Link href="/">Home</Link><Link href="/journal">Journal</Link></header>
    <main>{children}</main>
    <footer>The internet is loud enough. This is where you slow down.</footer>
  </body></html>);
}
