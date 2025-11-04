export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg p-8 rounded-2xl text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">⛔ Accès non autorisé</h1>
        <p className="text-gray-600">
          Vous n’avez pas les droits nécessaires pour accéder à cette page.
        </p>
      </div>
    </div>
  );
}
