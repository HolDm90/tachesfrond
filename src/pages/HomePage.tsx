// src/pages/HomePage.tsx
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Section Hero */}
      <section className="flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-32">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Gérez vos tâches et vos équipes facilement</h1>
        <p className="text-lg md:text-2xl mb-8 max-w-2xl">
          MonApp vous aide à organiser vos projets, suivre vos statistiques et collaborer efficacement avec vos équipes.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Link to="/auth/login">
            <Button size="lg" variant="default">Se connecter</Button>
          </Link>
          <Link to="/auth/register">
            <Button size="lg" variant="outline">Créer un compte</Button>
          </Link>
        </div>
      </section>

      {/* Section Fonctionnalités */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Fonctionnalités clés</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Gestion des tâches</h3>
              <p>Créez, assignez et suivez l’avancement des tâches de votre équipe en temps réel.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Suivi des statistiques</h3>
              <p>Visualisez des graphiques clairs pour suivre la performance de vos équipes et membres.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Collaboration simplifiée</h3>
              <p>Commentez, partagez et communiquez directement sur les tâches pour améliorer la collaboration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Ils nous font confiance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-6 border rounded-lg shadow-sm">
              <p className="italic mb-4">"MonApp a transformé la manière dont notre équipe travaille au quotidien."</p>
              <span className="font-semibold">— Alice, Chef de projet</span>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <p className="italic mb-4">"Une interface intuitive qui rend la gestion de nos tâches beaucoup plus simple."</p>
              <span className="font-semibold">— Bob, Développeur</span>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <p className="italic mb-4">"Suivre les performances et les statistiques n’a jamais été aussi facile."</p>
              <span className="font-semibold">— Claire, Responsable RH</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
