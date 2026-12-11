import React from "react";
import { Lock } from "lucide-react";

/** Reemplaza la vista previa de un PDF protegido con contraseña. */
export const PdfProtegidoAviso: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex flex-col items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-6 text-center ${className}`}>
    <Lock className="w-8 h-8 text-gray-400" />
    <p className="text-sm font-medium text-gray-600">Este PDF está protegido con contraseña</p>
    <p className="text-xs text-gray-400">La vista previa no está disponible.</p>
  </div>
);
