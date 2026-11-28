import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const role = (user.app_metadata as any)?.role;
  if (role === "client") redirect("/portal");

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-60 bg-slate-900 text-slate-100 flex flex-col p-4 gap-1">
        <div className="text-lg font-bold mb-4">MARVIC FLOW</div>
        <a href="/dashboard" className="rounded-lg px-3 py-2 hover:bg-slate-800 text-sm">Tableau de bord</a>
        <a href="/clients" className="rounded-lg px-3 py-2 hover:bg-slate-800 text-sm">Clients</a>
        <a href="/projects" className="rounded-lg px-3 py-2 hover:bg-slate-800 text-sm">Projets</a>
        <a href="/calendar" className="rounded-lg px-3 py-2 hover:bg-slate-800 text-sm">Calendrier</a>
        <div className="mt-auto">
          <a href="/login" className="rounded-lg px-3 py-2 hover:bg-slate-800 text-sm block">Déconnexion</a>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-white border-b flex items-center justify-end px-6">
          <span className="text-sm text-slate-500">{user.email} ({role})</span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
