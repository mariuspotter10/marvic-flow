"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [agencyId, setAgencyId] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        setAgencyId((user.app_metadata as any)?.agency_id);
      }
      loadClients();
    }
    getUser();
  }, []);

  async function loadClients() {
    setLoading(true);
    const { data, error } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
    if (!error && data) setClients(data);
    setLoading(false);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    if (!agencyId) {
      alert("Erreur : Impossible de trouver votre agence. Veuillez vous reconnecter.");
      return;
    }

    const { error } = await supabase.from("clients").insert({
      company_name: name,
      agency_id: agencyId,
    });

    if (error) {
      alert("Erreur : " + error.message);
    } else {
      setName("");
      loadClients();
    }
  }

  if (loading) return <p className="p-6">Chargement...</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Clients</h1>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom du client..."
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded-lg">
          + Ajouter
        </button>
      </form>

      {clients.length === 0 ? (
        <p className="text-slate-500">Aucun client trouvé.</p>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-3">Nom</th>
                <th className="p-3">Créé le</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3 font-medium">{c.company_name}</td>
                  <td className="p-3 text-slate-500">
                    {new Date(c.created_at).toLocaleDateString("fr-FR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
