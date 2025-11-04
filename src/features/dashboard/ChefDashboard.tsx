// src/features/dashboard/ChefDashboard.tsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchTeams } from "@/features/team/teamsSlice";
import { fetchTaches } from "@/features/taches/tacheSlice";

const ChefDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { teams, loading: teamsLoading } = useSelector((state: RootState) => state.teams);
  const { taches, loading: tachesLoading } = useSelector((state: RootState) => state.taches);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    dispatch(fetchTeams());
    dispatch(fetchTaches());
  }, [dispatch]);

  // Filtrer l’équipe dont il est chef
  const myTeams = teams.filter((team) => team.chef === user?.id);

  // Extraire les membres et tâches des équipes
  const myTeamMembers = myTeams.flatMap((team) => team.membres || []);
  const myTeamTaches = taches.filter((t) =>
    myTeams.some((team) => team.id === t.equipe)
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tableau de bord Chef d’équipe</h1>
      <p className="mt-2 text-gray-600">Bienvenue {user?.first_name || user?.email} 👨‍💼</p>

      {/* --- Équipe(s) --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Mes équipes</h2>
        {teamsLoading && <p>Chargement des équipes...</p>}
        {myTeams.length === 0 && !teamsLoading && <p>Aucune équipe trouvée.</p>}

        <ul className="space-y-2">
          {myTeams.map((team) => (
            <li key={team.id} className="border p-3 rounded-md">
              <p className="font-semibold">{team.nom}</p>
              <p className="text-sm text-gray-500">{team.membres?.length || 0} membres</p>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Membres --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Membres de mon équipe</h2>
        {myTeamMembers.length === 0 && <p>Aucun membre pour le moment.</p>}
        <ul className="grid grid-cols-2 gap-3">
          {myTeamMembers.map((membre) => (
            <li key={membre.id} className="p-3 border rounded-md">
              {membre.username}
            </li>
          ))}
        </ul>
      </div>

      {/* --- Tâches --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Tâches de mon équipe</h2>
        {tachesLoading && <p>Chargement des tâches...</p>}
        {myTeamTaches.length === 0 && !tachesLoading && (
          <p>Aucune tâche assignée à votre équipe.</p>
        )}

        <ul className="space-y-2">
          {myTeamTaches.map((tache) => (
            <li key={tache.id} className="p-3 border rounded-md">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{tache.titre}</p>
                  <p className="text-sm text-gray-500">{tache.description}</p>
                  <p className="text-xs text-gray-400">
                    Assignée à : {tache.assigne_a_username || "Non assignée"}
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

export default ChefDashboard;
