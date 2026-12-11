import { useEffect, useState } from "react";
import { pdfjs } from "../utils/pdfWorker";

/**
 * Indica si un PDF pide contraseña para abrirse, para no mostrar su vista
 * previa (el visor del navegador abriría el diálogo de contraseña).
 * Devuelve null mientras se comprueba. Si el archivo no se puede leer
 * (p. ej. por CORS) devuelve false y se muestra la vista previa normal.
 */
export function usePdfProtegido(url: string | null): boolean | null {
  const [resultado, setResultado] = useState<{ url: string; protegido: boolean } | null>(null);

  useEffect(() => {
    if (!url) return;
    let activo = true;
    // Sin onPassword, pdf.js rechaza con PasswordException en vez de preguntar.
    const tarea = pdfjs.getDocument({ url });
    tarea.promise
      .then(() => false)
      .catch((err: any) => err?.name === "PasswordException")
      .then((protegido) => {
        if (!activo) return;
        setResultado({ url, protegido });
        tarea.destroy();
      });
    return () => {
      activo = false;
      tarea.destroy();
    };
  }, [url]);

  return resultado && resultado.url === url ? resultado.protegido : null;
}
