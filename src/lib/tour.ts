/** Un día en el negocio: cada parada es una hora, una estancia y un color de fondo. */
export type Stop = {
  /** Grados alrededor de la maqueta. Cada estancia ocupa una esquina. */
  azimuth: number;
  /** Grados desde la vertical. */
  polar: number;
  distance: number;
  /** 0 mira al centro de la maqueta, 1 al centro de la estancia. */
  focus: number;
  background: string;
  night: number;
};

export const STOPS: Stop[] = [
  { azimuth: 4, polar: 60, distance: 33, focus: 0, background: '#bde3dd', night: 0 },
  { azimuth: 45, polar: 56, distance: 26.5, focus: 1, background: '#f9d35b', night: 0 },
  { azimuth: 135, polar: 56, distance: 26.5, focus: 1, background: '#7cc4de', night: 0 },
  { azimuth: 225, polar: 56, distance: 26.5, focus: 1, background: '#f2845c', night: 0 },
  { azimuth: 315, polar: 62, distance: 27, focus: 1, background: '#12263f', night: 1 },
];

export type TourState = Stop & { index: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const mixHex = (a: string, b: string, t: number) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

/** Se detiene cerca de cada parada y acelera en medio, para poder leer sin que nada se mueva. */
const settle = (t: number) => {
  const x = Math.min(1, Math.max(0, (t - 0.18) / 0.64));
  return x * x * (3 - 2 * x);
};

export function tourState(progress: number): TourState {
  const last = STOPS.length - 1;
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0)) * last;
  const from = Math.min(last - 1, Math.floor(p));
  const t = settle(p - from);
  const a = STOPS[from];
  const b = STOPS[from + 1];
  return {
    index: Math.round(p),
    azimuth: lerp(a.azimuth, b.azimuth, t),
    polar: lerp(a.polar, b.polar, t),
    distance: lerp(a.distance, b.distance, t),
    focus: lerp(a.focus, b.focus, t),
    background: mixHex(a.background, b.background, t),
    night: lerp(a.night, b.night, t),
  };
}

/** Solo para generar las imágenes fijas: `?parada=2` deja la cámara quieta y centrada. */
export const fixedStop = () => new URLSearchParams(location.search).get('parada');
