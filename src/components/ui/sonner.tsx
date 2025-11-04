// src/components/ui/sonner.tsx
"use client";

import { Toaster, toast } from "sonner";

// Tu peux créer un wrapper pour le Toaster si tu veux des props par défaut
export function AppToaster() {
  return <Toaster position="top-right" richColors />;
}

export { toast };
