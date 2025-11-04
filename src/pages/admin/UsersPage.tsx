"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

import { fetchUsers, updateUser, deleteUser } from "@/services/userService";
import CreateUserForm from "./CreateUserForm";
import type { User } from "@/services/userService";

// Icons
import { 
  MoreVertical, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle,
  UserPlus,
  Filter
} from "lucide-react";

// ✅ Constantes centralisées
export const GROUP_MAP = {
  membre: "Membre d'équipe",
  chef: "Chef d'équipe",
  admin: "Admin",
} as const;

export type GroupKey = keyof typeof GROUP_MAP;

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null);
  const [openCreate, setOpenCreate] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  // ✅ État local pour l'édition
  const [editForm, setEditForm] = useState({
    email: "",
    first_name: "",
    last_name: "",
  });

  const reverseGroupMap = Object.fromEntries(
    Object.entries(GROUP_MAP).map(([key, value]) => [value, key])
  ) as Record<string, GroupKey>;

  // Charger les utilisateurs
  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchUsers();
      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
      toast.error("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // ✅ Callback après création
  const handleUserCreated = () => {
    setOpenCreate(false);
    loadUsers();
  };

  // Valider utilisateur
  const handleValidate = async (id: number) => {
    try {
      await updateUser(id, { is_validated: true });
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, is_validated: true } : u))
      );
      toast.success("Utilisateur validé ✅");
      animateRow(id);
    } catch (error) {
      console.error("Error validating user:", error);
      toast.error("Erreur lors de la validation");
    }
  };

  // Changer le groupe
  const handleGroupChange = async (id: number, groupKey: string) => {
    if (!groupKey) return;
    
    try {
      const groupName = GROUP_MAP[groupKey as GroupKey];
      await updateUser(id, { groups: [groupName] });
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, groups: [groupName] } : u))
      );
      toast.success(`Groupe attribué : ${groupName}`);
      animateRow(id);
    } catch (error) {
      console.error("Error changing group:", error);
      toast.error("Erreur lors de l'attribution du groupe");
    }
  };

  // ✅ Ouvrir le dialog d'édition
  const openEditDialog = (user: User) => {
    setEditingUser(user);
    setEditForm({
      email: user.email,
      first_name: user.first_name || "",
      last_name: user.last_name || "",
    });
  };

  // ✅ Modifier un utilisateur
  const handleEditUser = async () => {
    if (!editingUser) return;
    
    try {
      await updateUser(editingUser.id, {
        email: editForm.email,
        first_name: editForm.first_name,
        last_name: editForm.last_name,
      });
      
      setUsers((prev) =>
        prev.map((u) => 
          u.id === editingUser.id 
            ? { 
                ...u, 
                email: editForm.email,
                first_name: editForm.first_name,
                last_name: editForm.last_name
              } 
            : u
        )
      );
      
      toast.success("Utilisateur modifié ✅");
      setEditingUser(null);
      animateRow(editingUser.id);
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Erreur lors de la modification");
    }
  };

  // Supprimer utilisateur
  const handleDeleteUser = async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success("Utilisateur supprimé 🗑️");
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  // Animation sur une ligne
  const animateRow = (id: number) => {
    setHighlightedRow(id);
    setTimeout(() => setHighlightedRow(null), 1500);
  };

  // Filtrer les utilisateurs selon la recherche
  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.groups.some(group => group.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Obtenir la couleur du badge selon le groupe
  const getGroupColor = (group: string) => {
    switch (group) {
      case "Admin":
        return "bg-red-100 text-red-800 border-red-200";
      case "Chef d'équipe":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Membre d'équipe":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4">
          <div className="space-y-1">
            <CardTitle className="text-2xl sm:text-3xl">Gestion des utilisateurs</CardTitle>
            <p className="text-sm text-muted-foreground">
              {filteredUsers.length} utilisateur{filteredUsers.length !== 1 ? 's' : ''} trouvé{filteredUsers.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Barre de recherche */}
            <div className="relative">
              <Input
                placeholder="Rechercher un utilisateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            </div>

            {/* Bouton nouveau utilisateur */}
            <Dialog open={openCreate} onOpenChange={setOpenCreate}>
              <DialogTrigger asChild>
                <Button className="w-full sm:w-auto">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Nouvel utilisateur
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-lg mx-4 sm:mx-0">
                <DialogHeader>
                  <DialogTitle>Créer un nouvel utilisateur</DialogTitle>
                </DialogHeader>

                <CreateUserForm
                  onUserCreated={handleUserCreated}
                  onClose={() => setOpenCreate(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>

        <CardContent className="p-0 sm:p-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground space-y-2">
                <UserPlus className="h-12 w-12 mx-auto opacity-50" />
                <p className="text-lg">
                  {searchTerm ? "Aucun utilisateur trouvé" : "Aucun utilisateur"}
                </p>
                <p className="text-sm">
                  {searchTerm ? "Essayez de modifier vos critères de recherche" : "Commencez par créer votre premier utilisateur"}
                </p>
                {!searchTerm && (
                  <Button 
                    onClick={() => setOpenCreate(true)}
                    className="mt-4"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Créer un utilisateur
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Version mobile - Cartes */}
              <div className="block sm:hidden space-y-4 p-4">
                {filteredUsers.map((u) => (
                  <Card 
                    key={u.id}
                    className={`
                      transition-colors duration-400
                      ${highlightedRow === u.id ? "bg-blue-50 dark:bg-blue-950 border-blue-200" : ""}
                    `}
                  >
                    <CardContent className="p-4 space-y-3">
                      {/* En-tête */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <p className="font-semibold text-sm">{u.email}</p>
                          <p className="text-sm text-muted-foreground">
                            {u.first_name} {u.last_name}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {u.is_validated ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                      </div>

                      {/* Groupes */}
                      <div className="flex flex-wrap gap-1">
                        {u.groups.map((group, index) => (
                          <Badge 
                            key={index} 
                            variant="outline" 
                            className={getGroupColor(group)}
                          >
                            {group}
                          </Badge>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {!u.is_validated ? (
                          <Button
                            size="sm"
                            onClick={() => handleValidate(u.id)}
                            className="flex-1"
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Valider
                          </Button>
                        ) : (
                          <select
                            className="flex-1 border rounded-lg px-2 py-1.5 text-sm bg-background"
                            value={reverseGroupMap[u.groups[0]] || ""}
                            onChange={(e) => handleGroupChange(u.id, e.target.value)}
                          >
                            <option value="">Changer groupe</option>
                            {Object.entries(GROUP_MAP).map(([key, label]) => (
                              <option key={key} value={key}>
                                {label}
                              </option>
                            ))}
                          </select>
                        )}

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditDialog(u)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteUser(u.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Version desktop - Tableau */}
              <div className="hidden sm:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[250px]">Email</TableHead>
                      <TableHead className="w-[120px]">Prénom</TableHead>
                      <TableHead className="w-[120px]">Nom</TableHead>
                      <TableHead className="w-[100px]">Validé</TableHead>
                      <TableHead className="w-[150px]">Groupe</TableHead>
                      <TableHead className="w-[200px] text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {filteredUsers.map((u) => (
                      <TableRow
                        key={u.id}
                        className={`
                          transition-colors duration-400
                          ${highlightedRow === u.id ? "bg-blue-50 dark:bg-blue-950" : ""}
                        `}
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <span className="truncate">{u.email}</span>
                          </div>
                        </TableCell>
                        <TableCell>{u.first_name || "—"}</TableCell>
                        <TableCell>{u.last_name || "—"}</TableCell>
                        <TableCell>
                          {u.is_validated ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Validé
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                              <XCircle className="h-3 w-3 mr-1" />
                              En attente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {u.groups.map((group, index) => (
                              <Badge 
                                key={index} 
                                variant="outline" 
                                className={getGroupColor(group)}
                              >
                                {group}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-end">
                            {!u.is_validated ? (
                              <Button
                                size="sm"
                                onClick={() => handleValidate(u.id)}
                                className="whitespace-nowrap"
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Valider
                              </Button>
                            ) : (
                              <select
                                className="border rounded-lg px-2 py-1.5 text-sm bg-background w-32"
                                value={reverseGroupMap[u.groups[0]] || ""}
                                onChange={(e) => handleGroupChange(u.id, e.target.value)}
                              >
                                <option value="">Changer groupe</option>
                                {Object.entries(GROUP_MAP).map(([key, label]) => (
                                  <option key={key} value={key}>
                                    {label}
                                  </option>
                                ))}
                              </select>
                            )}

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => openEditDialog(u)}>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleDeleteUser(u.id)}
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

      {/* Dialog d'édition */}
      <Dialog
        open={!!editingUser}
        onOpenChange={(open) => {
          if (!open) setEditingUser(null);
        }}
      >
        <DialogContent className="max-w-md mx-4 sm:mx-0">
          <DialogHeader>
            <DialogTitle>Modifier l'utilisateur</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-firstname">Prénom</Label>
                <Input
                  id="edit-firstname"
                  value={editForm.first_name}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      first_name: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-lastname">Nom</Label>
                <Input
                  id="edit-lastname"
                  value={editForm.last_name}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      last_name: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setEditingUser(null)}
              className="w-full sm:w-auto"
            >
              Annuler
            </Button>
            <Button 
              onClick={handleEditUser}
              className="w-full sm:w-auto"
            >
              Enregistrer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}