// src/components/layouts/Header.tsx
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <div className="text-2xl font-bold text-blue-600">MonApp</div>
        <nav className="flex items-center space-x-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Accueil</Link>
          <Link to="/auth/login" className="text-gray-700 hover:text-blue-600">Connexion</Link>
          <Link to="/auth/register">
            <Button variant="default" size="sm">S’inscrire</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
