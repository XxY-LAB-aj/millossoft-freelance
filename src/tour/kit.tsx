import { useMemo, type ReactNode } from 'react';
import { CanvasTexture, MeshBasicMaterial, MeshStandardMaterial, SRGBColorSpace } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Vec3 = [number, number, number];

export const paint = {
  ink: '#10203a',
  white: '#fbfaf6',
  floor: '#efe6d6',
  teal: '#1f8f8a',
  yellow: '#f9c93c',
  red: '#e2492f',
  pink: '#f5b5a8',
  blue: '#3f7fd0',
  wood: '#c98d5a',
  card: '#d9a066',
  leaf: '#3f8f57',
  steel: '#8b9bb0',
};

const materials = new Map<string, MeshStandardMaterial>();
export function matte(color: string) {
  let m = materials.get(color);
  if (!m) materials.set(color, (m = new MeshStandardMaterial({ color, roughness: 0.78 })));
  return m;
}

const boxes = new Map<string, RoundedBoxGeometry>();
function boxGeometry([w, h, d]: Vec3, r: number) {
  const key = `${w},${h},${d},${r}`;
  let g = boxes.get(key);
  if (!g) boxes.set(key, (g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))));
  return g;
}

type Placed = { at?: Vec3; turn?: Vec3; children?: ReactNode };

/** Caja redondeada apoyada en `at` (el punto es el centro de su base). */
export function Box({ size, color, at = [0, 0, 0], turn, r = 0.06, children }: Placed & { size: Vec3; color: string; r?: number }) {
  return (
    <group position={at} rotation={turn}>
      <mesh geometry={boxGeometry(size, r)} material={matte(color)} position-y={size[1] / 2} castShadow receiveShadow />
      {children}
    </group>
  );
}

export function Cylinder({ radius, top = radius, height, color, at = [0, 0, 0], turn }: Placed & { radius: number; top?: number; height: number; color: string }) {
  return (
    <group position={at} rotation={turn}>
      <mesh material={matte(color)} position-y={height / 2} castShadow receiveShadow>
        <cylinderGeometry args={[top, radius, height, 24]} />
      </mesh>
    </group>
  );
}

/** Figura sencilla, como las de una maqueta. */
export function Person({ at, turn = 0, shirt, skin, hair, seated = false }: { at: Vec3; turn?: number; shirt: string; skin: string; hair: string; seated?: boolean }) {
  const legs = seated ? 0.35 : 0.62;
  return (
    <group position={at} rotation-y={turn}>
      <Cylinder radius={0.2} top={0.23} height={legs} color={paint.ink} />
      <mesh material={matte(shirt)} position-y={legs + 0.34} castShadow>
        <capsuleGeometry args={[0.27, 0.32, 6, 18]} />
      </mesh>
      <mesh material={matte(skin)} position-y={legs + 0.95} castShadow>
        <sphereGeometry args={[0.23, 24, 18]} />
      </mesh>
      <mesh material={matte(hair)} position={[0, legs + 1.0, -0.035]} castShadow>
        <sphereGeometry args={[0.245, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
      </mesh>
    </group>
  );
}

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

/** Pantalla con luz propia, dibujada en un lienzo. Mira hacia +z. */
export function Screen({ size, draw, at = [0, 0, 0], turn }: Placed & { size: [number, number]; draw: Draw }) {
  const material = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = Math.round((512 * size[1]) / size[0]);
    const c = canvas.getContext('2d')!;
    draw(c, canvas.width, canvas.height);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 8;
    return new MeshBasicMaterial({ map });
  }, [draw, size[0], size[1]]);
  return (
    <mesh position={at} rotation={turn} material={material}>
      <planeGeometry args={size} />
    </mesh>
  );
}

/** Dos tabiques interiores y su suelo. La estancia se abre hacia +x y +z. */
export function Room({ wall, floor, children }: { wall: string; floor: string; children: ReactNode }) {
  return (
    <group position={[3, 0, 3]}>
      <Box size={[5.94, 0.12, 5.94]} color={floor} r={0.03} />
      <Box size={[5.94, 2.9, 0.14]} color={wall} at={[0, 0.1, -2.9]} r={0.04} />
      <Box size={[0.14, 2.9, 5.94]} color={wall} at={[-2.9, 0.1, 0]} r={0.04} />
      <group position-y={0.12}>{children}</group>
    </group>
  );
}

export function round(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export const type = (px: number, weight = 700) => `${weight} ${px}px "Archivo Variable", sans-serif`;
