// src/features/dashboard/MembreDashboard.tsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchTaches } from "@/features/taches/tacheSlice";
import CommentSection from "@/pages/commentaire/CommentSection";

const MembreDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { taches, loading, error } = useSelector((state: RootState) => state.taches);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    dispatch(fetchTaches());
  }, [dispatch]);

  // Filtrer les tâches assignées au membre connecté
  const mesTaches = taches.filter((tache) => tache.assigne_a === user?.id);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tableau de bord Membre</h1>
      <p className="mt-2 text-gray-600">Bienvenue {user?.first_name || user?.email} 👋</p>

      {/* --- Liste des tâches --- */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h2 className="font-semibold mb-3">Mes tâches</h2>

        {loading && <p>Chargement...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {mesTaches.length === 0 && !loading && (
          <p className="text-gray-500">Aucune tâche assignée pour le moment.</p>
        )}

        <ul className="space-y-2">
          {mesTaches.map((tache) => (
            <li key={tache.id} className="p-3 border rounded-md">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{tache.titre}</p>
                  <p className="text-sm text-gray-500">{tache.description}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                    {tache.priorite?.nom || "Sans priorité"}
                  </span>
                  <span className="text-xs bg-green-100 px-2 py-1 rounded">
                    {tache.statut?.nom || "Sans statut"}
                  </span>
                  <CommentSection tacheId={tache.id} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MembreDashboard;
