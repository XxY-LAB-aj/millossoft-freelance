import { lazy, Suspense, useEffect, useState } from 'react';
import { canRender3D, readDeviceEnv } from '../lib/capability';
import { fixedStop } from '../lib/tour';

// Three.js pesa: solo lo descarga quien va a ver la maqueta en 3D.
const TourScene = lazy(() => import('./TourScene'));

export default function TourCanvas() {
  const [track, setTrack] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.querySelector<HTMLElement>('[data-tour]');
    if (!el || !(fixedStop() !== null || canRender3D(readDeviceEnv()))) return;
    // Los textos de las pantallas se dibujan una sola vez: la letra tiene que estar cargada.
    document.fonts.load('800 40px "Archivo Variable"').finally(() => setTrack(el));
  }, []);

  if (!track) return null;
  return (
    <Suspense fallback={null}>
      <TourScene
        track={track}
        onLost={() => {
          // Si la tarjeta gráfica falla, vuelven las imágenes fijas.
          track.querySelectorAll<HTMLImageElement>('img[data-src]').forEach((img) => (img.src = img.dataset.src!));
          setTrack(null);
        }}
      />
    </Suspense>
  );
}
