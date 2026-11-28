"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  async function loadClients() {
    setLoading(true);
    const { data, error } = await supabase.from("clients").select("*");
    if (!error && data) setClients(data);
    setLoading(false);
  }

  useEffect(() => {
    loadClients();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    // On récupère l'agence_id de l'utilisateur connecté
    const { data: { user } } = await supabase.auth.getUser();
    const agencyId = (user?.app_metadata as any)?.agency_id;

    const { error } = await supabase.from("clients").insert({
      company_name: name,
      agency_id: agencyId,
    });

    if (error) {
      alert("Erreur : " + error.message);
    } else {
      setName("");
      loadClients(); // On recharge la liste
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Clients</h1>

      {/* Formulaire d'ajout */}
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

      {/* Liste des clients */}
      {loading ? (
        <p>Chargement...</p>
      ) : clients.length === 0 ? (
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
