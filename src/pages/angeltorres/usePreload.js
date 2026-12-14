import { useEffect, useState } from "react";

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });

/**
 * Descarga primero `first` (lo que se ve al abrir) y las fuentes; al terminar marca `ready`.
 * Después baja `rest` en orden, en segundo plano, para que estén listas al hacer scroll.
 * `maxWait` evita que alguien con mala señal se quede atorado en la pantalla de carga.
 */
export function usePreload(first, rest, { minWait = 600, maxWait = 6000 } = {}) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    let done = 0;
    const finish = () => alive && setReady(true);
    const cap = setTimeout(finish, maxWait);

    const critical = first.map((src) =>
      loadImage(src).then(() => alive && setProgress(Math.round((++done / first.length) * 100))),
    );
    Promise.all([...critical, document.fonts?.ready, new Promise((r) => setTimeout(r, minWait))]).then(async () => {
      clearTimeout(cap);
      finish();
      for (const src of rest) {
        if (!alive) break;
        await loadImage(src);
      }
    });

    return () => {
      alive = false;
      clearTimeout(cap);
    };
  }, [first, rest, minWait, maxWait]);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  return { ready, progress };
}
