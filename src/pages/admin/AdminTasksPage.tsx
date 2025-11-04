// src/components/admin/AdminTasksPage.tsx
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
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Eye, 
  Edit, 
  Trash2,
  Calendar,
  User,
  Users,
  Clock,
  CheckCircle2,
  PlayCircle,
  PauseCircle,
  AlertCircle,
  BarChart3,
  Download,
  MessageCircle,
  Send
} from "lucide-react";
import { 
  fetchTaches, 
  deleteTache, 
  updateTache,
  fetchStatuts,
  fetchPriorites,
  fetchTeams,
  fetchAllUsers,
  addComment,
  deleteComment,
} from "@/services/tacheService";
import type {Tache,
   Statut,
   Priorite,
   Team,
   User as UserType} from "@/services/tacheService";

// Types pour les filtres
interface FilterState {
  statut: string;
  priorite: string;
  equipe: string;
  assigne_a: string;
  search: string;
}

export default function AdminTasksPage() {
  const [tasks, setTasks] = useState<Tache[]>([]);
  const [statuts, setStatuts] = useState<Statut[]>([]);
  const [priorites, setPriorites] = useState<Priorite[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Tache | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    statut: '',
    priorite: '',
    equipe: '',
    assigne_a: '',
    search: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [newComment, setNewComment] = useState("");

  // Charger toutes les données
  const loadData = async () => {
    try {
      setLoading(true);
      const [tasksData, statutsData, prioritesData, teamsData, usersData] = await Promise.all([
        fetchTaches(),
        fetchStatuts(),
        fetchPriorites(),
        fetchTeams(),
        fetchAllUsers()
      ]);
      
      setTasks(tasksData);
      setStatuts(statutsData);
      setPriorites(prioritesData);
      setTeams(teamsData);
      setUsers(usersData);
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
      toast.error("Erreur lors du chargement des données");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Appliquer les filtres
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.titre.toLowerCase().includes(filters.search.toLowerCase()) ||
      task.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      task.assigne_a?.email.toLowerCase().includes(filters.search.toLowerCase()) ||
      task.equipe?.nom.toLowerCase().includes(filters.search.toLowerCase());

    const matchesStatut = !filters.statut || task.statut.id.toString() === filters.statut;
    const matchesPriorite = !filters.priorite || task.priorite.id.toString() === filters.priorite;
    const matchesEquipe = !filters.equipe || task.equipe?.id.toString() === filters.equipe;
    const matchesAssigne = !filters.assigne_a || task.assigne_a?.id.toString() === filters.assigne_a;

    return matchesSearch && matchesStatut && matchesPriorite && matchesEquipe && matchesAssigne;
  });

  // Supprimer une tâche
  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTache(id);
      setTasks(tasks.filter(task => task.id !== id));
      if (selectedTask?.id === id) {
        setSelectedTask(null);
      }
      toast.success("Tâche supprimée avec succès");
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast.error("Erreur lors de la suppression de la tâche");
    }
  };

  // Changer le statut d'une tâche
  const handleStatusChange = async (taskId: number, newStatusId: number) => {
    try {
      await updateTache(taskId, { statut: newStatusId });
      setTasks(tasks.map(task => 
        task.id === taskId ? { 
          ...task, 
          statut: statuts.find(s => s.id === newStatusId) || task.statut 
        } : task
      ));
      if (selectedTask?.id === taskId) {
        setSelectedTask({
          ...selectedTask,
          statut: statuts.find(s => s.id === newStatusId) || selectedTask.statut
        });
      }
      toast.success("Statut mis à jour");
    } catch (error) {
      console.error("Erreur lors du changement de statut:", error);
      toast.error("Erreur lors de la mise à jour du statut");
    }
  };

  // Ajouter un commentaire
  const handleAddComment = async (taskId: number) => {
    if (!newComment.trim()) return;
    
    try {
      const comment = await addComment(taskId, newComment);
      setTasks(tasks.map(task => 
        task.id === taskId ? { 
          ...task, 
          commentaires: [...task.commentaires, comment] 
        } : task
      ));
      if (selectedTask?.id === taskId) {
        setSelectedTask({
          ...selectedTask,
          commentaires: [...selectedTask.commentaires, comment]
        });
      }
      setNewComment("");
      toast.success("Commentaire ajouté");
    } catch (error) {
      console.error("Erreur lors de l'ajout du commentaire:", error);
      toast.error("Erreur lors de l'ajout du commentaire");
    }
  };

  // Supprimer un commentaire
  const handleDeleteComment = async (commentId: number, taskId: number) => {
    try {
      await deleteComment(commentId);
      setTasks(tasks.map(task => 
        task.id === taskId ? { 
          ...task, 
          commentaires: task.commentaires.filter(c => c.id !== commentId) 
        } : task
      ));
      if (selectedTask?.id === taskId) {
        setSelectedTask({
          ...selectedTask,
          commentaires: selectedTask.commentaires.filter(c => c.id !== commentId)
        });
      }
      toast.success("Commentaire supprimé");
    } catch (error) {
      console.error("Erreur lors de la suppression du commentaire:", error);
      toast.error("Erreur lors de la suppression du commentaire");
    }
  };

  // Obtenir la couleur du badge selon le statut
  const getStatusColor = (statutNom: string) => {
    switch (statutNom) {
      case "Terminée":
        return "bg-green-100 text-green-800 border-green-200";
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "En attente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Annulée":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Obtenir la couleur du badge selon la priorité
  const getPriorityColor = (prioriteNom: string) => {
    switch (prioriteNom) {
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

  // Obtenir l'icône selon le statut
  const getStatusIcon = (statutNom: string) => {
    switch (statutNom) {
      case "Terminée":
        return <CheckCircle2 className="h-3 w-3" />;
      case "En cours":
        return <PlayCircle className="h-3 w-3" />;
      case "En attente":
        return <PauseCircle className="h-3 w-3" />;
      case "Annulée":
        return <AlertCircle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  // Réinitialiser les filtres
  const resetFilters = () => {
    setFilters({
      statut: '',
      priorite: '',
      equipe: '',
      assigne_a: '',
      search: ''
    });
  };

  // Statistiques calculées
  const stats = {
    total: tasks.length,
    enCours: tasks.filter(t => t.statut.nom === "En cours").length,
    terminees: tasks.filter(t => t.statut.nom === "Terminée").length,
    enRetard: tasks.filter(t => 
      t.date_echeance && 
      new Date(t.date_echeance) < new Date() && 
      t.statut.nom !== "Terminée"
    ).length
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 flex-col">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
        <p>Chargement des tâches...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* En-tête */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold">Gestion des Tâches</h1>
          <p className="text-sm text-muted-foreground">
            {filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''} trouvée{filteredTasks.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Barre de recherche */}
          <div className="relative flex-1">
            <Input
              placeholder="Rechercher une tâche..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="pl-10 w-full"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          </div>

          {/* Bouton filtre */}
          <Button 
            variant="outline" 
            onClick={() => setShowFilters(!showFilters)}
            className="w-full sm:w-auto"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtres
            {(filters.statut || filters.priorite || filters.equipe || filters.assigne_a) && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                !
              </Badge>
            )}
          </Button>

          {/* Bouton nouvelle tâche */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle tâche
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Créer une nouvelle tâche</DialogTitle>
                <DialogDescription>
                  Remplissez les informations pour créer une nouvelle tâche
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Formulaire de création de tâche à implémenter
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filtres avancés */}
      {showFilters && (
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Filtre statut */}
              <div className="space-y-2">
                <Label htmlFor="status-filter">Statut</Label>
                <select
                  id="status-filter"
                  value={filters.statut}
                  onChange={(e) => setFilters(prev => ({ ...prev, statut: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-background"
                >
                  <option value="">Tous les statuts</option>
                  {statuts.map(statut => (
                    <option key={statut.id} value={statut.id}>
                      {statut.nom}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtre priorité */}
              <div className="space-y-2">
                <Label htmlFor="priority-filter">Priorité</Label>
                <select
                  id="priority-filter"
                  value={filters.priorite}
                  onChange={(e) => setFilters(prev => ({ ...prev, priorite: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-background"
                >
                  <option value="">Toutes les priorités</option>
                  {priorites.map(priorite => (
                    <option key={priorite.id} value={priorite.id}>
                      {priorite.nom}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtre équipe */}
              <div className="space-y-2">
                <Label htmlFor="team-filter">Équipe</Label>
                <select
                  id="team-filter"
                  value={filters.equipe}
                  onChange={(e) => setFilters(prev => ({ ...prev, equipe: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-background"
                >
                  <option value="">Toutes les équipes</option>
                  {teams.map(team => (
                    <option key={team.id} value={team.id}>
                      {team.nom}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtre assigné à */}
              <div className="space-y-2">
                <Label htmlFor="assignee-filter">Assigné à</Label>
                <select
                  id="assignee-filter"
                  value={filters.assigne_a}
                  onChange={(e) => setFilters(prev => ({ ...prev, assigne_a: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-background"
                >
                  <option value="">Tous les utilisateurs</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.first_name && user.last_name 
                        ? `${user.first_name} ${user.last_name}`
                        : user.email
                      }
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Boutons de contrôle des filtres */}
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={resetFilters} size="sm">
                Réinitialiser
              </Button>
              <Button onClick={() => setShowFilters(false)} size="sm">
                Appliquer
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Tâches créées</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En cours</CardTitle>
            <PlayCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enCours}</div>
            <p className="text-xs text-muted-foreground">En progression</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Terminées</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.terminees}</div>
            <p className="text-xs text-muted-foreground">Tâches accomplies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En retard</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enRetard}</div>
            <p className="text-xs text-muted-foreground">Échéance dépassée</p>
          </CardContent>
        </Card>
      </div>

      {/* Liste des tâches */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Liste des tâches</CardTitle>
            <CardDescription>
              Gestion complète de toutes les tâches du système
            </CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground space-y-2">
                <BarChart3 className="h-12 w-12 mx-auto opacity-50" />
                <p className="text-lg">
                  {filters.search || filters.statut || filters.priorite || filters.equipe || filters.assigne_a
                    ? "Aucune tâche ne correspond aux filtres" 
                    : "Aucune tâche trouvée"
                  }
                </p>
                <p className="text-sm">
                  {filters.search || filters.statut || filters.priorite || filters.equipe || filters.assigne_a
                    ? "Essayez de modifier vos critères de recherche" 
                    : "Commencez par créer votre première tâche"
                  }
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Version mobile - Cartes */}
              <div className="block lg:hidden space-y-4 p-4">
                {filteredTasks.map((task) => (
                  <Card key={task.id} className="overflow-hidden">
                    <CardContent className="p-4 space-y-3">
                      {/* En-tête */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-1 flex-1">
                          <h3 className="font-semibold text-sm leading-tight">
                            {task.titre}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedTask(task)}>
                              <Eye className="h-4 w-4 mr-2" />
                              Détails
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDeleteTask(task.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Métadonnées */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className={getStatusColor(task.statut.nom)}>
                            {getStatusIcon(task.statut.nom)}
                            <span className="ml-1">{task.statut.nom}</span>
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(task.priorite.nom)}>
                            {task.priorite.nom}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span className="truncate">
                              {task.assigne_a ? 
                                `${task.assigne_a.first_name || ''} ${task.assigne_a.last_name || ''}`.trim() || task.assigne_a.email : 
                                'Non assignée'
                              }
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span className="truncate">
                              {task.equipe?.nom || 'Aucune équipe'}
                            </span>
                          </div>
                        </div>

                        {task.date_echeance && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>Échéance: {new Date(task.date_echeance).toLocaleDateString('fr-FR')}</span>
                          </div>
                        )}

                        {task.commentaires.length > 0 && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MessageCircle className="h-3 w-3" />
                            <span>{task.commentaires.length} commentaire{task.commentaires.length !== 1 ? 's' : ''}</span>
                          </div>
                        )}
                      </div>

                      {/* Actions rapides */}
                      <div className="flex gap-2 pt-2">
                        <select
                          value={task.statut.id}
                          onChange={(e) => handleStatusChange(task.id, parseInt(e.target.value))}
                          className="flex-1 text-xs border rounded px-2 py-1 bg-background"
                        >
                          {statuts.map(statut => (
                            <option key={statut.id} value={statut.id}>
                              {statut.nom}
                            </option>
                          ))}
                        </select>
                        <Button variant="outline" size="sm" onClick={() => setSelectedTask(task)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Version desktop - Tableau */}
              <div className="hidden lg:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[300px]">Tâche</TableHead>
                      <TableHead className="w-[100px]">Statut</TableHead>
                      <TableHead className="w-[100px]">Priorité</TableHead>
                      <TableHead className="w-[150px]">Assignée à</TableHead>
                      <TableHead className="w-[150px]">Équipe</TableHead>
                      <TableHead className="w-[120px]">Échéance</TableHead>
                      <TableHead className="w-[100px]">Commentaires</TableHead>
                      <TableHead className="w-[80px] text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow key={task.id} className="group">
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{task.titre}</div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {task.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(task.statut.nom)}>
                            {getStatusIcon(task.statut.nom)}
                            <span className="ml-1">{task.statut.nom}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getPriorityColor(task.priorite.nom)}>
                            {task.priorite.nom}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {task.assigne_a ? (
                            <div className="text-sm">
                              {task.assigne_a.first_name && task.assigne_a.last_name
                                ? `${task.assigne_a.first_name} ${task.assigne_a.last_name}`
                                : task.assigne_a.email
                              }
                              <div className="text-xs text-muted-foreground">
                                {task.assigne_a.email}
                              </div>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">Non assignée</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {task.equipe ? (
                            <Badge variant="outline">
                              <Users className="h-3 w-3 mr-1" />
                              {task.equipe.nom}
                            </Badge>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {task.date_echeance ? (
                            <div className="text-sm">
                              {new Date(task.date_echeance).toLocaleDateString('fr-FR')}
                              {new Date(task.date_echeance) < new Date() && task.statut.nom !== "Terminée" && (
                                <Badge variant="outline" className="ml-1 bg-red-50 text-red-700 border-red-200 text-xs">
                                  Retard
                                </Badge>
                              )}
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MessageCircle className="h-3 w-3 text-muted-foreground" />
                            {task.commentaires.length}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setSelectedTask(task)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Voir les détails
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={() => handleDeleteTask(task.id)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Supprimer
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialogue de détails de tâche */}
      <Dialog open={!!selectedTask} onOpenChange={(open) => !open && setSelectedTask(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedTask.titre}</DialogTitle>
                <DialogDescription>
                  Créée le {new Date(selectedTask.date_creation).toLocaleDateString('fr-FR')}
                  {selectedTask.createur && ` par ${selectedTask.createur.first_name} ${selectedTask.createur.last_name}`}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Statut et priorité */}
                <div className="flex flex-wrap gap-4">
                  <div>
                    <Label>Statut</Label>
                    <div className="mt-1">
                      <select
                        value={selectedTask.statut.id}
                        onChange={(e) => handleStatusChange(selectedTask.id, parseInt(e.target.value))}
                        className="border rounded-lg px-3 py-1 text-sm bg-background"
                      >
                        {statuts.map(statut => (
                          <option key={statut.id} value={statut.id}>
                            {statut.nom}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <Label>Priorité</Label>
                    <div className="mt-1">
                      <Badge variant="outline" className={getPriorityColor(selectedTask.priorite.nom)}>
                        {selectedTask.priorite.nom}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <Label>Description</Label>
                  <div className="mt-1 p-3 border rounded-lg bg-muted/50">
                    <p className="text-sm whitespace-pre-wrap">{selectedTask.description}</p>
                  </div>
                </div>

                {/* Métadonnées */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Assignée à</Label>
                      <div className="mt-1 text-sm">
                        {selectedTask.assigne_a ? (
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div>
                                {selectedTask.assigne_a.first_name && selectedTask.assigne_a.last_name
                                  ? `${selectedTask.assigne_a.first_name} ${selectedTask.assigne_a.last_name}`
                                  : selectedTask.assigne_a.email
                                }
                              </div>
                              <div className="text-muted-foreground">{selectedTask.assigne_a.email}</div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Non assignée</span>
                        )}
                      </div>
                    </div>

                    {selectedTask.createur && (
                      <div>
                        <Label>Créateur</Label>
                        <div className="mt-1 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div>{selectedTask.createur.first_name} {selectedTask.createur.last_name}</div>
                              <div className="text-muted-foreground">{selectedTask.createur.email}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Équipe</Label>
                      <div className="mt-1 text-sm">
                        {selectedTask.equipe ? (
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>{selectedTask.equipe.nom}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Aucune équipe</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label>Dates</Label>
                      <div className="mt-1 space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Création:</span>
                          <span>{new Date(selectedTask.date_creation).toLocaleDateString('fr-FR')}</span>
                        </div>
                        {selectedTask.date_echeance && (
                          <div className="flex justify-between">
                            <span>Échéance:</span>
                            <span className={new Date(selectedTask.date_echeance) < new Date() && selectedTask.statut.nom !== "Terminée" ? "text-red-600 font-medium" : ""}>
                              {new Date(selectedTask.date_echeance).toLocaleDateString('fr-FR')}
                              {new Date(selectedTask.date_echeance) < new Date() && selectedTask.statut.nom !== "Terminée" && " ⚠️"}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Commentaires */}
                <div>
                  <Label>Commentaires ({selectedTask.commentaires.length})</Label>
                  <div className="mt-3 space-y-4 max-h-60 overflow-y-auto">
                    {selectedTask.commentaires.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        Aucun commentaire pour le moment
                      </p>
                    ) : (
                      selectedTask.commentaires.map((comment) => (
                        <div key={comment.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm font-medium">
                                {comment.auteur.first_name && comment.auteur.last_name
                                  ? `${comment.auteur.first_name} ${comment.auteur.last_name}`
                                  : comment.auteur.username || comment.auteur.email
                                }
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(comment.date_creation).toLocaleDateString('fr-FR')}
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteComment(comment.id, selectedTask.id)}
                              className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-sm whitespace-pre-wrap">{comment.contenu}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Formulaire d'ajout de commentaire */}
                  <div className="mt-4 flex gap-2">
                    <Textarea
                      placeholder="Ajouter un commentaire..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="flex-1"
                      rows={2}
                    />
                    <Button 
                      onClick={() => handleAddComment(selectedTask.id)}
                      disabled={!newComment.trim()}
                      className="self-end"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
                  <Button variant="outline" className="w-full sm:w-auto">
                    <Edit className="h-4 w-4 mr-2" />
                    Modifier la tâche
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" className="w-full sm:w-auto">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Supprimer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer la tâche</AlertDialogTitle>
                        <AlertDialogDescription>
                          Êtes-vous sûr de vouloir supprimer la tâche "{selectedTask.titre}" ? 
                          Cette action est irréversible.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            handleDeleteTask(selectedTask.id);
                            setSelectedTask(null);
                          }}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Supprimer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}