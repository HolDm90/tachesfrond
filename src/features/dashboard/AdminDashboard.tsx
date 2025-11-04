// src/features/dashboard/AdminDashboard.tsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchUsers } from "@/features/users/usersSlice";
import { fetchTeams } from "@/features/team/teamsSlice";
import { fetchTaches } from "@/features/taches/tacheSlice";

const AdminDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { users, loading: usersLoading } = useSelector((state: RootState) => state.users);
  const { teams, loading: teamsLoading } = useSelector((state: RootState) => state.teams);
  const { taches, loading: tachesLoading } = useSelector((state: RootState) => state.taches);

  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchTeams());
    dispatch(fetchTaches());
  }, [dispatch]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tableau de bord Administrateur</h1>
      <p className="mt-2 text-gray-600">Bienvenue {user?.first_name || user?.email} 👑</p>

      {/* --- Utilisateurs --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Utilisateurs</h2>
        {usersLoading && <p>Chargement...</p>}
        {users.length === 0 && !usersLoading && <p>Aucun utilisateur trouvé.</p>}
        <ul className="grid grid-cols-2 gap-3">
          {users.map((u) => (
            <li key={u.id} className="p-3 border rounded-md">
              <p className="font-semibold">{u.username}</p>
              <p className="text-xs text-gray-500">{u.email}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Équipes --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Équipes</h2>
        {teamsLoading && <p>Chargement...</p>}
        {teams.length === 0 && !teamsLoading && <p>Aucune équipe trouvée.</p>}
        <ul className="space-y-2">
          {teams.map((team) => (
            <li key={team.id} className="p-3 border rounded-md">
              <p className="font-semibold">{team.nom}</p>
              <p className="text-xs text-gray-500">
                Chef : {team.chef_username || "Non défini"}
              </p>
              <p className="text-xs text-gray-400">
                Membres : {team.membres?.length || 0}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Tâches --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Toutes les tâches</h2>
        {tachesLoading && <p>Chargement...</p>}
        {taches.length === 0 && !tachesLoading && <p>Aucune tâche trouvée.</p>}
        <ul className="space-y-2">
          {taches.map((tache) => (
            <li key={tache.id} className="p-3 border rounded-md">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{tache.titre}</p>
                  <p className="text-sm text-gray-500">{tache.description}</p>
                  <p className="text-xs text-gray-400">
                    Assignée à : {tache.assigne_a_username || "Non assignée"}
                  </p>
                  <p className="text-xs text-gray-400">
                    Équipe : {tache.equipe_nom || "Non définie"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                    {tache.priorite?.nom || "Sans priorité"}
                  </span>
                  <span className="text-xs bg-green-100 px-2 py-1 rounded">
                    {tache.statut?.nom || "Sans statut"}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
