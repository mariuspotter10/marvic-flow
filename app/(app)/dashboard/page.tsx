import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = createClient();

  // On récupère simplement les données sans demander de "comptage" complexe
  const { data: clients } = await supabase.from("clients").select("id").eq("archived", false);
  const { data: projects } = await supabase.from("projects").select("id").neq("status", "done");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tableau de bord - VERSION 2</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-xl border p-5 shadow-sm">
          <div className="text-sm text-slate-500">Clients actifs</div>
          <div className="text-3xl font-semibold mt-1">{clients?.length ?? 0}</div>
        </div>
        <div className="bg-white rounded-xl border p-5 shadow-sm">
          <div className="text-sm text-slate-500">Projets en cours</div>
          <div className="text-3xl font-semibold mt-1">{projects?.length ?? 0}</div>
        </div>
      </div>
    </div>
  );
}
