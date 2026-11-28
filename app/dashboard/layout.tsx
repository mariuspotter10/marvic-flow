import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white p-6 space-y-4">
        <h2 className="text-lg font-bold">MARVIC FLOW</h2>
        <nav className="flex flex-col space-y-2 text-sm">
          <Link href="/dashboard">Tableau de bord</Link>
          <Link href="/dashboard/clients">Clients (§4.1)</Link>
          <Link href="/dashboard/projects">Projets (§4.2)</Link>
          <Link href="/dashboard/calendar">Calendrier (§4.3)</Link>
          <Link href="/dashboard/invoices">Factures (§4.6)</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
