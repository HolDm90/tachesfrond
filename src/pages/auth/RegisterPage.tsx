/* "use client";

import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser } from "@/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type RegisterFormValues = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password2: string;
};

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors: formErrors },
  } = useForm<RegisterFormValues>();

  // 🔹 Watch pour surveiller le mot de passe en temps réel
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("password2");

  // Message d’erreur temps réel si les mots de passe ne correspondent pas
  const passwordMismatch =
    confirmPasswordValue && passwordValue !== confirmPasswordValue;

  const onSubmit = async (data: RegisterFormValues) => {
    setErrors([]);
    setSuccess("");

    if (passwordMismatch) {
      setErrors(["Le mot de passe et sa confirmation ne correspondent pas."]);
      return;
    }

    try {
      const payload = {
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        email: data.email.trim(),
        password: data.password,
        password2: data.password2
      };

      const resultAction = await dispatch(registerUser(payload));

      if (registerUser.fulfilled.match(resultAction)) {
        setSuccess(
          "Inscription réussie ! Votre compte sera validé par un administrateur. Vous pouvez maintenant vous connecter."
        );

        setTimeout(() => navigate("/login"), 2000);
      } else {
        if (resultAction.payload) {
          if (typeof resultAction.payload === "string") setErrors([resultAction.payload]);
          else if (typeof resultAction.payload === "object")
            setErrors(Object.values(resultAction.payload).flat() as string[]);
        }
      }
    } catch {
      setErrors(["Erreur inconnue. Veuillez réessayer."]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto p-4">
      <div>
        <Label>Prénom</Label>
        <Input {...register("first_name", { required: "Le prénom est requis." })} />
        {formErrors.first_name && (
          <p className="text-red-500">{formErrors.first_name.message}</p>
        )}
      </div>

      <div>
        <Label>Nom</Label>
        <Input {...register("last_name", { required: "Le nom est requis." })} />
        {formErrors.last_name && (
          <p className="text-red-500">{formErrors.last_name.message}</p>
        )}
      </div>

      <div>
        <Label>Email</Label>
        <Input
          type="email"
          {...register("email", {
            required: "L'email est requis.",
            pattern: { value: /^\S+@\S+$/i, message: "Email invalide." },
          })}
        />
        {formErrors.email && (
          <p className="text-red-500">{formErrors.email.message}</p>
        )}
      </div>

      <div>
        <Label>Mot de passe</Label>
        <Input
          type="password"
          {...register("password", {
            required: "Le mot de passe est requis.",
            minLength: { value: 6, message: "Le mot de passe doit contenir au moins 6 caractères." },
          })}
        />
        {formErrors.password && (
          <p className="text-red-500">{formErrors.password.message}</p>
        )}
      </div>

      <div>
        <Label>Confirmer le mot de passe</Label>
        <Input
          type="password"
          {...register("password2", { required: "La confirmation est requise." })}
        />
        {formErrors.password2 && (
          <p className="text-red-500">{formErrors.password2.message}</p>
        )}
        {passwordMismatch && (
          <p className="text-red-500">Les mots de passe ne correspondent pas.</p>
        )}
      </div>

      {errors.length > 0 &&
        errors.map((err, i) => (
          <p key={i} className="text-red-500">
            {err}
          </p>
        ))}

      {success && <p className="text-green-500">{success}</p>}

      <Button type="submit" disabled={loading}>
        {loading ? "Inscription..." : "S'inscrire"}
      </Button>
    </form>
  );
}
 */

"use client";

import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser } from "@/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";

type RegisterFormValues = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password2: string;
};

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isValid },
  } = useForm<RegisterFormValues>({ mode: "onChange" });

  // 🔹 Vérification temps réel des mots de passe
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("password2");
  const passwordMismatch =
    confirmPasswordValue && passwordValue !== confirmPasswordValue;

  // 🔹 Auto-focus sur le premier champ avec erreur
  useEffect(() => {
    if (errors.first_name) document.getElementById("first_name")?.focus();
    else if (errors.last_name) document.getElementById("last_name")?.focus();
    else if (errors.email) document.getElementById("email")?.focus();
    else if (errors.password) document.getElementById("password")?.focus();
    else if (errors.password2) document.getElementById("password2")?.focus();
  }, [errors]);

  const onSubmit = async (data: RegisterFormValues) => {
    if (passwordMismatch) {
      setError("password2", {
        type: "manual",
        message: "Les mots de passe ne correspondent pas.",
      });
      return;
    }

    try {
      const payload = {
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        email: data.email.trim(),
        password: data.password,
        password2: data.password2,
      };

      const resultAction = await dispatch(registerUser(payload));

      if (registerUser.fulfilled.match(resultAction)) {
        toast.success(
          "Inscription réussie ! Votre compte sera validé par un administrateur."
        );
        setTimeout(() => navigate("/auth/login"), 2000);
      } else {
        if (resultAction.payload) {
          // 🔹 Mapper erreurs backend vers les champs
          const backendErrors = resultAction.payload as Record<string, string[]>;
          Object.entries(backendErrors).forEach(([field, messages]) => {
            if (field in data) {
              setError(field as keyof RegisterFormValues, {
                type: "server",
                message: messages[0],
              });
            } else {
              toast.error(messages[0]);
            }
          });
        }
      }
    } catch {
      toast.error("Erreur inconnue. Veuillez réessayer.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md mx-auto p-4"
    >
      <div>
        <Label htmlFor="first_name">Prénom</Label>
        <Input
          id="first_name"
          {...register("first_name", { required: "Le prénom est requis." })}
        />
        {errors.first_name && (
          <p className="text-red-500">{errors.first_name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="last_name">Nom</Label>
        <Input
          id="last_name"
          {...register("last_name", { required: "Le nom est requis." })}
        />
        {errors.last_name && (
          <p className="text-red-500">{errors.last_name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          {...register("email", {
            required: "L'email est requis.",
            pattern: { value: /^\S+@\S+$/i, message: "Email invalide." },
          })}
        />
        {errors.email && (
          <p className="text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          type="password"
          {...register("password", {
            required: "Le mot de passe est requis.",
            minLength: {
              value: 6,
              message: "Le mot de passe doit contenir au moins 6 caractères.",
            },
          })}
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="password2">Confirmer le mot de passe</Label>
        <Input
          id="password2"
          type="password"
          {...register("password2", {
            required: "La confirmation est requise.",
          })}
        />
        {errors.password2 && (
          <p className="text-red-500">{errors.password2.message}</p>
        )}
        {passwordMismatch && (
          <p className="text-red-500">Les mots de passe ne correspondent pas.</p>
        )}
      </div>

      <Button type="submit" disabled={loading || !isValid} className="w-full">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            Inscription...
          </span>
        ) : (
          "S'inscrire"
        )}
      </Button>

      <p className="text-sm text-gray-600 text-center">
        Déjà inscrit ?{" "}
        <a href="/auth/login" className="text-blue-500 hover:underline">
          Connectez-vous
        </a>
      </p>
    </form>
  );
}
