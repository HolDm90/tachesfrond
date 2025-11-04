/* "use client";

import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser, setCredentials } from "@/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState<string>("");

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>();

  const onSubmit = async (data: LoginFormValues) => {
    setErrorMsg("");

    try {
      const loginAction = await dispatch(loginUser(data));
      
      if (!loginUser.fulfilled.match(loginAction)) {
        // ⚠️ gérer les erreurs du backend
        const payload = loginAction.payload as any;
        if (payload?.non_field_errors) {
          setErrorMsg(payload.non_field_errors.join(" "));
        } else if (typeof payload === "string") {
          setErrorMsg(payload);
        } else {
          setErrorMsg("Erreur de connexion. Vérifiez vos identifiants.");
        }
        return;
      }

      const { user, access, refresh  } = loginAction.payload;

      // Vérifier si le compte est validé
      if (!user.is_active || !user.is_validated) {
        setErrorMsg("Votre compte n'a pas encore été validé par un administrateur.");
        return;
      }

      // Stocker utilisateur et tokens
      dispatch(setCredentials({
        user,
        accessToken: access,
        refreshToken: refresh,
      }));

      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Redirection selon le rôle
      const groups: string[] = user.groups || [];
      if (groups.includes("admin")) navigate("/admin");
      else if (groups.includes("chef")) navigate("/chef");
      else navigate("/member");

    } catch (err) {
      setErrorMsg("Erreur inconnue. Veuillez réessayer.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto p-4">
      <div>
        <Label>Email</Label>
        <Input
          type="email"
          {...register("email", {
            required: "L’email est obligatoire",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Format d’email invalide",
            },
          })}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <Label>Mot de passe</Label>
        <Input
          type="password"
          {...register("password", { required: "Le mot de passe est obligatoire" })}
        />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}
      </div>

      {errorMsg && <p className="text-red-500">{errorMsg}</p>}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Connexion..." : "Se connecter"}
      </Button>
    </form>
  );
}
 */

/* "use client";

import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser, setCredentials } from "@/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({ mode: "onChange" });

  // 🔹 Auto-focus sur le premier champ avec erreur
  useEffect(() => {
    if (errors.email) document.getElementById("email")?.focus();
    else if (errors.password) document.getElementById("password")?.focus();
  }, [errors]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const loginAction = await dispatch(loginUser(data));

      if (!loginUser.fulfilled.match(loginAction)) {
        const payload = loginAction.payload as any;

        if (payload?.non_field_errors) {
          setError("email", { type: "server", message: payload.non_field_errors.join(" ") });
        } else if (typeof payload === "string") {
          toast.error(payload);
        } else {
          toast.error("Erreur de connexion. Vérifiez vos identifiants.");
        }
        return;
      }

      const { user, access, refresh } = loginAction.payload;

      // Vérifier si le compte est validé
      if (!user.is_active || !user.is_validated) {
        toast.error("Votre compte n'a pas encore été validé par un administrateur.");
        return;
      }

      // Stocker utilisateur et tokens
      dispatch(
        setCredentials({
          user,
          accessToken: access,
          refreshToken: refresh,
        })
      );

      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Redirection selon le rôle
      const groups: string[] = user.groups || [];
      if (groups.includes("admin")) {
        toast.success("Connexion réussie 🎉 Bienvenue Admin !");
        navigate("/admin");
      } else if (groups.includes("chef")) {
        toast.success("Connexion réussie ✅ Bienvenue Chef !");
        navigate("/chef");
      } else {
        toast.success("Connexion réussie 👋 Bienvenue !");
        navigate("/member");
      }
    } catch (err) {
      toast.error("Erreur inconnue. Veuillez réessayer.");
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md mx-auto p-4"
    >
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email", {
            required: "L’email est obligatoire",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Format d’email invalide",
            },
          })}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password", { required: "Le mot de passe est obligatoire" })}
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
      </div>

      <Button type="submit" disabled={loading || !isValid} className="w-full">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            Connexion...
          </span>
        ) : (
          "Se connecter"
        )}
      </Button>

      <p className="text-sm text-gray-600 text-center">
        Pas encore inscrit ?{" "}
        <a href="/auth/register" className="text-blue-500 hover:underline">
          Créez un compte
        </a>
      </p>
    </form>
  );
}
 */


"use client";

import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser, setCredentials } from "@/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  const { register, handleSubmit, setError, formState: { errors, isValid } } = useForm<LoginFormValues>({ mode: "onChange" });

  // 🔹 Auto-focus sur le premier champ avec erreur
  useEffect(() => {
    if (errors.email) document.getElementById("email")?.focus();
    else if (errors.password) document.getElementById("password")?.focus();
  }, [errors]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const loginAction = await dispatch(loginUser(data));

      if (!loginUser.fulfilled.match(loginAction)) {
        const payload = loginAction.payload as any;
        if (payload?.non_field_errors) {
          setError("email", { type: "server", message: payload.non_field_errors.join(" ") });
        } else if (typeof payload === "string") {
          toast.error(payload);
        } else {
          toast.error("Erreur de connexion. Vérifiez vos identifiants.");
        }
        return;
      }

      const { user, access, refresh } = loginAction.payload;

      if (!user.is_active || !user.is_validated) {
        toast.error("Votre compte n'a pas encore été validé par un administrateur.");
        return;
      }

      // Stocker utilisateur et tokens
      dispatch(setCredentials({ user, accessToken: access, refreshToken: refresh }));
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // 🔹 Redirection selon le groupe exact
      const redirectMap: Record<string, string> = {
        "admin": "/admin",
        "chef d’équipe": "/chef",
        "membre d’équipe": "/member",
        "pending": "/member",
      };

      // Normalisation des noms pour éviter les problèmes de casse ou d’accents
      const normalizedGroups = user.groups?.map((g: string) => g.toLowerCase()) || [];
      const targetGroup = normalizedGroups.find(g => Object.keys(redirectMap).includes(g)) || "pending";
      const targetRoute = redirectMap[targetGroup];

      // Toast personnalisé
      toast.success(`Connexion réussie 🎉 Bienvenue ${targetGroup.replace("-", " ")} !`);
      navigate(targetRoute);

    } catch (err) {
      toast.error("Erreur inconnue. Veuillez réessayer.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto p-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email", {
            required: "L’email est obligatoire",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Format d’email invalide" },
          })}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password", { required: "Le mot de passe est obligatoire" })}
        />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}
      </div>

      <Button type="submit" disabled={loading || !isValid} className="w-full">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            Connexion...
          </span>
        ) : "Se connecter"}
      </Button>

      <p className="text-sm text-gray-600 text-center">
        Pas encore inscrit ?{" "}
        <a href="/auth/register" className="text-blue-500 hover:underline">
          Créez un compte
        </a>
      </p>
    </form>
  );
}
