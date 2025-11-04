import { Link, Outlet } from "react-router-dom";

export default function MemberLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-900 text-white p-4 space-y-4">
        <h2 className="text-xl font-bold">Membre</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/member">🏠 Accueil</Link>
          <Link to="/member/tasks">📋 Mes Tâches</Link>
          <Link to="/member/comments">💬 Mes Commentaires</Link>
          <Link to="/member/profile">👤 Profil</Link>
        </nav>
      </aside>

      {/* Contenu */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
