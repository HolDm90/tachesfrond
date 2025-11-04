import { Link, Outlet } from "react-router-dom";

export default function ChefLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white p-4 space-y-4">
        <h2 className="text-xl font-bold">Chef d'Équipe</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/chef">🏠 Accueil</Link>
          <Link to="/chef/team">👥 Mon Équipe</Link>
          <Link to="/chef/tasks">📋 Tâches d’équipe</Link>
          <Link to="/chef/comments">💬 Commentaires</Link>
          <Link to="/chef/stats">📊 Statistiques</Link>
        </nav>
      </aside>

      {/* Contenu */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
