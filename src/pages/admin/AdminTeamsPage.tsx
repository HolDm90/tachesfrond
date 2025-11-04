// src/components/admin/AdminTeamsPage.tsx
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Users, 
  ClipboardList, 
  Eye,
  Trash2,
  Plus
} from "lucide-react";
import { 
  fetchTeamsWithTasks, 
  deleteTeam, 
  type TeamWithTasks 
} from "@/services/teamService";

export default function AdminTeamsPage() {
  const [teams, setTeams] = useState<TeamWithTasks[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<TeamWithTasks | null>(null);

  // Charger les équipes avec leurs tâches
  const loadTeams = async () => {
    try {
      setLoading(true);
      const teamsData = await fetchTeamsWithTasks();
      setTeams(teamsData);
    } catch (error) {
      console.error("Erreur lors du chargement des équipes:", error);
      toast.error("Erreur lors du chargement des équipes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  // Filtrer les équipes selon la recherche
  const filteredTeams = teams.filter(team =>
    team.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.members.some(member => 
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.last_name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Supprimer une équipe
  const handleDeleteTeam = async (teamId: number) => {
    try {
      await deleteTeam(teamId);
      setTeams(teams.filter(team => team.id !== teamId));
      toast.success("Équipe supprimée avec succès");
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast.error("Erreur lors de la suppression de l'équipe");
    }
  };

  // Obtenir la couleur du badge selon le statut
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case "Terminée":
        return "bg-green-100 text-green-800 border-green-200";
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "En attente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Obtenir la couleur du badge selon la priorité
  const getPriorityColor = (priorite: string) => {
    switch (priorite) {
      case "Haute":
        return "bg-red-100 text-red-800 border-red-200";
      case "Moyenne":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Basse":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        <p className="ml-2">Chargement des équipes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Équipes</h1>
          <p className="text-muted-foreground">
            Liste des équipes et leurs tâches associées
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Rechercher une équipe ou un membre..."
              className="pl-10 w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle équipe
          </Button>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Équipes totales</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teams.length}</div>
            <p className="text-xs text-muted-foreground">
              Équipes créées
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tâches totales</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {teams.reduce((total, team) => total + team.taches_count, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Toutes les tâches assignées
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Moyenne tâches/équipe</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {teams.length > 0 
                ? Math.round(teams.reduce((total, team) => total + team.taches_count, 0) / teams.length)
                : 0
              }
            </div>
            <p className="text-xs text-muted-foreground">
              Tâches par équipe en moyenne
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tableau des équipes */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des équipes</CardTitle>
          <CardDescription>
            {filteredTeams.length} équipe{filteredTeams.length !== 1 ? 's' : ''} trouvée{filteredTeams.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredTeams.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm ? "Aucune équipe ne correspond à votre recherche" : "Aucune équipe trouvée"}
              </p>
              {!searchTerm && (
                <Button className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Créer la première équipe
                </Button>
              )}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Équipe</TableHead>
                    <TableHead>Membres</TableHead>
                    <TableHead>Tâches</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTeams.map((team) => (
                    <TableRow key={team.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        <div>
                          <p className="font-semibold">{team.nom}</p>
                          {team.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {team.description}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="secondary" className="mb-1">
                            <Users className="h-3 w-3 mr-1" />
                            {team.members.length} membre{team.members.length !== 1 ? 's' : ''}
                          </Badge>
                          <div className="text-xs text-muted-foreground">
                            {team.members.slice(0, 3).map(member => (
                              <div key={member.id}>
                                {member.first_name && member.last_name 
                                  ? `${member.first_name} ${member.last_name}`
                                  : member.email
                                }
                              </div>
                            ))}
                            {team.members.length > 3 && (
                              <div>+{team.members.length - 3} autres</div>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">
                            <ClipboardList className="h-3 w-3 mr-1" />
                            {team.taches_count} tâche{team.taches_count !== 1 ? 's' : ''}
                          </Badge>
                          {team.taches_count > 0 && (
                            <div className="text-xs text-muted-foreground">
                              {team.taches.slice(0, 2).map(tache => (
                                <div key={tache.id} className="truncate max-w-[200px]">
                                  {tache.titre}
                                </div>
                              ))}
                              {team.taches_count > 2 && (
                                <div>+{team.taches_count - 2} autres</div>
                              )}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {/* Dialogue pour voir les détails */}
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedTeam(team)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Détails
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Détails de l'équipe: {team.nom}</DialogTitle>
                                <DialogDescription>
                                  Liste des membres et tâches assignées à cette équipe
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-6">
                                {/* Informations de l'équipe */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <h4 className="font-semibold mb-3">Membres de l'équipe</h4>
                                    {team.members.length === 0 ? (
                                      <p className="text-muted-foreground">Aucun membre dans cette équipe</p>
                                    ) : (
                                      <div className="space-y-2">
                                        {team.members.map((member) => (
                                          <div key={member.id} className="flex items-center justify-between p-2 border rounded">
                                            <div>
                                              <p className="font-medium">
                                                {member.first_name && member.last_name 
                                                  ? `${member.first_name} ${member.last_name}`
                                                  : member.email
                                                }
                                              </p>
                                              <p className="text-sm text-muted-foreground">{member.email}</p>
                                            </div>
                                            {member.is_validated && (
                                              <Badge variant="outline" className="bg-green-50 text-green-700">
                                                Validé
                                              </Badge>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  <div>
                                    <h4 className="font-semibold mb-3">Statistiques</h4>
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span>Membres:</span>
                                        <span className="font-medium">{team.members.length}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Tâches totales:</span>
                                        <span className="font-medium">{team.taches_count}</span>
                                      </div>
                                      {team.created_at && (
                                        <div className="flex justify-between">
                                          <span>Créée le:</span>
                                          <span className="font-medium">
                                            {new Date(team.created_at).toLocaleDateString('fr-FR')}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* Liste des tâches */}
                                <div>
                                  <h4 className="font-semibold mb-3">Tâches de l'équipe</h4>
                                  {team.taches.length === 0 ? (
                                    <p className="text-muted-foreground">Aucune tâche assignée à cette équipe</p>
                                  ) : (
                                    <div className="space-y-3">
                                      {team.taches.map((tache) => (
                                        <div key={tache.id} className="border rounded-lg p-4">
                                          <div className="flex justify-between items-start mb-2">
                                            <div className="flex-1">
                                              <p className="font-medium">{tache.titre}</p>
                                              {tache.description && (
                                                <p className="text-sm text-muted-foreground mt-1">
                                                  {tache.description}
                                                </p>
                                              )}
                                              {tache.assignee && (
                                                <p className="text-sm text-muted-foreground mt-1">
                                                  Assignée à: {tache.assignee.first_name} {tache.assignee.last_name}
                                                </p>
                                              )}
                                            </div>
                                            <div className="flex gap-2 ml-4">
                                              <Badge variant="outline" className={getStatusColor(tache.statut)}>
                                                {tache.statut}
                                              </Badge>
                                              <Badge variant="outline" className={getPriorityColor(tache.priorite)}>
                                                {tache.priorite}
                                              </Badge>
                                            </div>
                                          </div>
                                          <div className="flex justify-between items-center text-sm text-muted-foreground">
                                            <span>
                                              Créée le {new Date(tache.created_at).toLocaleDateString('fr-FR')}
                                            </span>
                                            {tache.echeance && (
                                              <span>
                                                Échéance: {new Date(tache.echeance).toLocaleDateString('fr-FR')}
                                              </span>
                                            )}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>

                          {/* Dialogue de suppression */}
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Supprimer l'équipe</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir supprimer l'équipe "{team.nom}" ? 
                                  Cette action est irréversible.
                                  {team.taches_count > 0 && (
                                    <span className="block mt-2 text-red-600 font-medium">
                                      Attention: {team.taches_count} tâche{team.taches_count !== 1 ? 's' : ''} associée{team.taches_count !== 1 ? 's' : ''} seront également supprimée{team.taches_count !== 1 ? 's' : ''}.
                                    </span>
                                  )}
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteTeam(team.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Supprimer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}