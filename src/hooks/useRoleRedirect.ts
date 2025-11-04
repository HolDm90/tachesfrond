// src/hooks/useRoleRedirect.ts
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function useRoleRedirect() {
  const navigate = useNavigate();

  const redirectByRole = (user: any) => {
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
  };

  return { redirectByRole };
}
