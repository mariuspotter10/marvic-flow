"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadClients(); }, []);

  async function loadClients() {
    setLoading(true);
    const { data } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
    if (data) setClients(data);
    setLoading(false);
  }

  async function addClient(e: React.FormEvent) {
    e.preventDefault();
    if (!companyName) return;
    const { error } = await supabase.from("clients").insert({ company_name: companyName });
    if (error) alert(error.message);
    else { setCompanyName(""); loadClients(); }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Gestion des clients</h1>
      <form onSubmit={addClient} className="flex gap-2">
        <input 
          value={companyName} 
          onChange={e => setCompanyName(e.target.value)} 
          placeholder="Nom de l'entreprise..." 
          className="border p-2 rounded flex-1" 
        />
        <button className="bg-slate-900 text-white px-4 py-2 rounded">Créer</button>
      </form>
      {loading ? <p>Chargement...</p> : (
        <ul className="space-y-2">
          {clients.map(c => (
            <li key={c.id} className="bg-white p-4 rounded shadow-sm border flex justify-between">
              <span className="font-semibold">{c.company_name}</span>
              <span className="text-slate-400 text-sm">{new Date(c.created_at).toLocaleDateString("fr-FR")}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
