import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
      <h1 className="text-4xl font-bold mb-4">MARVIC FLOW</h1>
      <p className="text-slate-600 mb-8 text-center max-w-md">
        La plateforme de gestion pour les agences de communication.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800"
        >
          Se connecter
        </Link>
        <Link
          href="/signup"
          className="border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100"
        >
          Créer une agence
        </Link>
      </div>
    </main>
  );
}
