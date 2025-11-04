/* import { useEffect, useMemo } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useNavigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
  groups?: string[]; // les groupes autorisés pour cette route
}


const groupRoutes: Record<string, string> = {
  admin: "/admin",
  chef: "/chef",
  membre: "/member",
};

export default function ProtectedRoute({ groups }: ProtectedRouteProps) {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  // Vérifie autorisation
  const isAuthorized = useMemo(() => {
    if (!user) return false;
    if (!groups) return true;

    return user.groups?.some((g: string) =>
      groups.some((group) => group.toLowerCase() === g.toLowerCase())
    ) ?? false;
  }, [user, groups]);

  // Redirection automatique
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
      return;
    }

    if (!isAuthorized) {
      navigate("/unauthorized");
      return;
    }

    // Redirection selon le premier groupe correspondant
    if (user.groups?.length) {
      for (const g of user.groups) {
        const route = groupRoutes[g.toLowerCase()];
        if (route) {
          navigate(route);
          break;
        }
      }
    }
  }, [user, isAuthorized, navigate]);

  // Chargement
  if (!user) return <div>Chargement...</div>;

  return isAuthorized ? <Outlet /> : null;
}
 */


import { useEffect, useMemo } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
  groups?: string[];
}

const groupRoutes: Record<string, string> = {
  admin: "/admin",
  chef: "/chef",
  membre: "/member",
};

export default function ProtectedRoute({ groups }: ProtectedRouteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const isAuthorized = useMemo(() => {
    if (!user) return false;
    if (!groups) return true;
    return user.groups?.some((g: string) =>
      groups.some((group) => group.toLowerCase() === g.toLowerCase())
    );
  }, [user, groups]);

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
      return;
    }

    if (!isAuthorized) {
      navigate("/unauthorized");
      return;
    }

    // 🚫 Empêcher redirection forcée si l'utilisateur est déjà sur une bonne route
    const userGroup = user.groups?.[0]?.toLowerCase();
    const defaultRoute = groupRoutes[userGroup || ""];

    if (defaultRoute && location.pathname === "/") {
      navigate(defaultRoute);
    }
  }, [user, isAuthorized, navigate, location.pathname]);

  if (!user) return <div>Chargement...</div>;

  return isAuthorized ? <Outlet /> : null;
}
