import { redirect } from "next/navigation";
import { authDb } from "../../../lib/db";
async function signIn(f: FormData) {
  "use server";
  const { error } = await (await authDb()).auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
  redirect(error ? "/admin/login?failed=1" : "/admin");
}
export default async function Login({ searchParams }: { searchParams: Promise<{ failed?: string }> }) {
  return (<form className="stack" action={signIn}><h1>Sign in</h1>
    {(await searchParams).failed && <p role="alert">Email or password is wrong. Try again.</p>}
    <input name="email" type="email" placeholder="Email" required /><input name="password" type="password" placeholder="Password" required /><button>Sign in</button></form>);
}
