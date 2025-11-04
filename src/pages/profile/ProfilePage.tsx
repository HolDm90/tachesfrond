"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getProfile, updateProfile, changePassword } from "@/features/auth/authSlice";

// shadcn/ui
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

interface PasswordForm {
  old_password: string;
  new_password: string;
}

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.auth);

  // form profil
  const { register, handleSubmit, reset } = useForm<any>();

  // form password
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
  } = useForm<PasswordForm>();

  // charger profil au montage
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  // reset form quand user change
  useEffect(() => {
    if (user) {
      reset(user);
    }
  }, [user, reset]);

  // update profil
  const onSubmitProfile = async (data: any) => {
    try {
      await dispatch(updateProfile(data)).unwrap();
      toast.success("Profil mis à jour ✅");
    } catch {
      toast.error("Erreur mise à jour profil ❌");
    }
  };

  // change password
  const onSubmitPassword = async (data: PasswordForm) => {
    try {
      await dispatch(changePassword(data)).unwrap();
      resetPassword();
      toast.success("Mot de passe changé ✅");
    } catch {
      toast.error("Erreur changement mot de passe ❌");
    }
  };

  if (loading && !user) return <p>Chargement...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold">Mon profil</h2>

      {/* Profil */}
      <Card>
        <CardHeader>
          <CardTitle>Infos personnelles</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-4">
            <div>
              <Label htmlFor="last_name">Nom</Label>
              <Input id="last_name" {...register("last_name")} />
            </div>
            <div>
              <Label htmlFor="first_name">Prénom</Label>
              <Input id="first_name" {...register("first_name")} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" {...register("email")} />
            </div>

            <div>
              <Label>Rôle</Label>
              <p className="font-semibold capitalize">{user?.group}</p>
            </div>

            <Button type="submit">Sauvegarder</Button>
          </form>
        </CardContent>
      </Card>

      {/* Mot de passe */}
      <Card>
        <CardHeader>
          <CardTitle>Changer le mot de passe</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handlePasswordSubmit(onSubmitPassword)}
            className="space-y-4"
          >
            <div>
              <Label htmlFor="old_password">Ancien mot de passe</Label>
              <Input
                type="password"
                id="old_password"
                {...registerPassword("old_password")}
              />
            </div>
            <div>
              <Label htmlFor="new_password">Nouveau mot de passe</Label>
              <Input
                type="password"
                id="new_password"
                {...registerPassword("new_password")}
              />
            </div>
            <Button type="submit" variant="secondary">
              Mettre à jour
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
