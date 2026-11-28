"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const DEMO_ACCOUNTS = [
  { label: "Admin agence", email: "admin@marvicflow.demo", role: "agency_admin" },
  { label: "Collaborateur", email: "collab@marvicflow.demo", role: "collaborator" },
  { label: "Client final", email: "client@marvicflow.demo", role: "client" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function doLogin(email: string, password: string) {
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    
    const { data: { user } } = await supabase.auth.getUser();
    const role = (user?.app_metadata as any)?.role;
    router.push(role === "client" ? "/portal" : "/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md space-y-4">
        <form
          onSubmit={(e) => { e.preventDefault(); doLogin(email, password); }}
          className="bg-white rounded-xl shadow p-8 space-y-4"
        >
          <h1 className="text-2xl font-bold">Connexion — MARVIC FLOW</h1>
          <input value={email} onChange={e => setEmail(e.target.value)}
            type="email" placeholder="Email" required
            className="w-full border rounded-lg px-3 py-2" />
          <input value={password} onChange={e => setPassword(e.target.value)}
            type="password" placeholder="Mot de passe" required
            className="w-full border rounded-lg px-3 py-2" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button disabled={loading}
            className="w-full bg-slate-900 text-white rounded-lg py-2 font-medium disabled:opacity-50">
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <div className="bg-white rounded-xl shadow p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase">Connexion démo rapide</p>
          {DEMO_ACCOUNTS.map(a => (
            <button key={a.email}
              onClick={() => doLogin(a.email, "Demo1234!")}
              disabled={loading}
              className="w-full text-left text-sm px-3 py-2 rounded-lg border hover:bg-slate-50">
              <span className="font-medium">{a.label}</span>
              <span className="text-slate-500"> — {a.email}</span>
            </button>
          ))}
          <p className="text-xs text-slate-400 pt-1">Mot de passe : <code>Demo1234!</code></p>
        </div>
      </div>
    </main>
  );
}
