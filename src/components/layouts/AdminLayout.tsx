import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 space-y-4">
        <h2 className="text-xl font-bold">Admin</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/admin">🏠 Accueil</Link>
          <Link to="/admin/users">👤 Utilisateurs</Link>
          <Link to="/admin/teams">👥 Équipes</Link>
          <Link to="/admin/tasks">📋 Tâches</Link>
          <Link to="/admin/stats">📊 Statistiques</Link>
          <Link to="/admin/settings">⚙️ Paramètres</Link>
        </nav>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
