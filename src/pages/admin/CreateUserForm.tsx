"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createUser } from "@/services/userService";
import { GROUP_MAP, type GroupKey } from "./UsersPage";
import { useEffect } from "react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// ✅ Validation avec Zod utilisant les clés du GROUP_MAP
const formSchema = z.object({
  email: z.string().email("Email invalide"),
  first_name: z.string().min(2, "Prénom requis (2 caractères min)"),
  last_name: z.string().min(2, "Nom requis (2 caractères min)"),
  password: z.string().min(6, "Mot de passe trop court (6 caractères min)"),
  group: z.enum(["membre", "chef", "admin"] as const),
});

type FormData = z.infer<typeof formSchema>;

interface CreateUserFormProps {
  onUserCreated?: () => void;
  onClose?: () => void;
  open?: boolean;
}

export default function CreateUserForm({
  onUserCreated,
  onClose,
  open,
}: CreateUserFormProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      first_name: "",
      last_name: "",
      password: "",
      group: "membre",
    },
  });

  // ✅ Reset du formulaire quand le dialogue s'ouvre/ferme
  useEffect(() => {
    if (!open) {
      // Petit délai pour éviter les conflits avec l'animation de fermeture
      setTimeout(() => {
        form.reset();
      }, 300);
    }
  }, [open, form]);

  const onSubmit = async (data: FormData) => {
    try {
      // Utilise GROUP_MAP importé au lieu de dupliqué
      const groupName = GROUP_MAP[data.group];

      await createUser({
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
        password: data.password,
        groups: [groupName],
      });

      toast.success("Utilisateur créé avec succès 🎉");
      
      // ✅ Reset le formulaire
      form.reset();

      // ✅ Fermer le dialogue après un délai pour éviter les conflits
      setTimeout(() => {
        onUserCreated?.();
      }, 100);
      
    } catch (err: any) {
      console.error("Error creating user:", err);
      
      // Gestion d'erreurs plus spécifique
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Erreur lors de la création";
      
      toast.error(errorMessage);
    }
  };

  const handleClose = () => {
    form.reset();
    onClose?.();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" translate="no">
        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email *</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="exemple@mail.com"
                  autoComplete="email"
                  {...field}
                  disabled={form.formState.isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Prénom + Nom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prénom *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Jean"
                    autoComplete="given-name"
                    {...field}
                    disabled={form.formState.isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Dupont"
                    autoComplete="family-name"
                    {...field}
                    disabled={form.formState.isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Mot de passe */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mot de passe *</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  {...field}
                  disabled={form.formState.isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Groupe */}
        <FormField
          control={form.control}
          name="group"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Groupe *</FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                defaultValue={field.value}
                disabled={form.formState.isSubmitting}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un groupe" />
                  </SelectTrigger>
                </FormControl>

                <SelectContent>
                  {(Object.entries(GROUP_MAP) as [GroupKey, string][]).map(
                    ([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Boutons */}
        <div className="flex gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="flex-1"
            disabled={form.formState.isSubmitting}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            className="flex-1"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Création..." : "Créer"}
          </Button>
        </div>
      </form>
    </Form>
  );
}