"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    setLoading(true);
    const { data, error } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
    if (error) console.error(error);
    if (data) setClients(data);
    setLoading(false);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    const { error } = await supabase.from("clients").insert({ name: name });

    if (error) {
      alert("Erreur : " + error.message);
    } else {
      setName("");
      loadClients();
    }
  }

  if (loading) return <p className="p-6">Chargement...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Mes Clients</h1>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom du client (ex: SPIRO)..."
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded-lg">
          + Ajouter
        </button>
      </form>

      {clients.length === 0 ? (
        <p className="text-slate-500">Aucun client pour le moment.</p>
      ) : (
        <ul className="space-y-2">
          {clients.map((c) => (
            <li key={c.id} className="bg-white p-3 border rounded-lg shadow-sm">
              {c.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
