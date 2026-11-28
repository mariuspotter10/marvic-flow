import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = createClient();

  const [
    { count: clientsCount },
    { count: projectsCount },
  ] = await Promise.all([
    supabase.from("clients").select("*", { count: "exact", head: true }).eq("archived", false),
    supabase.from("projects").select("*", { count: "exact", head: true }).neq("status", "done"),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tableau de bord</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-xl border p-5 shadow-sm">
          <div className="text-sm text-slate-500">Clients actifs</div>
          <div className="text-3xl font-semibold mt-1">{clientsCount ?? 0}</div>
        </div>
        <div className="bg-white rounded-xl border p-5 shadow-sm">
          <div className="text-sm text-slate-500">Projets en cours</div>
          <div className="text-3xl font-semibold mt-1">{projectsCount ?? 0}</div>
        </div>
      </div>
    </div>
  );
}
