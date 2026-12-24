import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Box, Cylinder, paint, Person, Room, round, Screen, type } from './kit';

const sale = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, paint.white);
  round(c, 0, 0, w, 62, 0, paint.teal);
  c.fillStyle = paint.white;
  c.font = type(32);
  c.fillText('Venta', 24, 43);
  [['Café', '4.50'], ['Pan', '1.20'], ['Aceite', '6.90']].forEach(([a, b], i) => {
    c.fillStyle = paint.ink;
    c.font = type(30, 500);
    c.textAlign = 'left';
    c.fillText(a, 24, 116 + i * 48);
    c.textAlign = 'right';
    c.fillText(b, w - 24, 116 + i * 48);
  });
  round(c, 24, h - 92, w - 48, 68, 12, paint.red);
  c.fillStyle = paint.white;
  c.font = type(34, 800);
  c.textAlign = 'center';
  c.fillText('Cobrar 12.60', w / 2, h - 46);
};

const goods = [paint.red, paint.yellow, paint.teal, paint.white, paint.blue, paint.pink];

function Shelf({ y }: { y: number }) {
  return (
    <group position={[0.4, y, -2.55]}>
      <Box size={[4.4, 0.09, 0.55]} color={paint.wood} r={0.02} />
      {Array.from({ length: 9 }, (_, i) =>
        (i + Math.round(y * 2)) % 3 === 0 ? (
          <Cylinder key={i} radius={0.15} height={0.42} color={goods[(i * 2 + 1) % 6]} at={[-1.95 + i * 0.49, 0.09, 0]} />
        ) : (
          <Box key={i} size={[0.32, 0.36 + (i % 3) * 0.1, 0.3]} color={goods[(i + Math.round(y * 3)) % 6]} at={[-1.95 + i * 0.49, 0.09, 0]} r={0.04} />
        ),
      )}
    </group>
  );
}

export function Till() {
  const paper = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime % 4) / 4;
    if (paper.current) paper.current.scale.y = 0.15 + 0.85 * Math.min(1, t * 2.2);
  });
  return (
    <Room wall={paint.teal} floor={paint.floor}>
      <Shelf y={0.75} />
      <Shelf y={1.7} />
      <Box size={[3.5, 1.05, 0.9]} color={paint.white} at={[0.1, 0, 0.35]} r={0.08} />
      <Box size={[3.7, 0.1, 1.1]} color={paint.wood} at={[0.1, 1.05, 0.35]} r={0.04} />
      <Box size={[0.9, 1.05, 1.7]} color={paint.white} at={[-1.65, 0, -0.35]} r={0.08} />
      <Box size={[1.1, 0.1, 1.9]} color={paint.wood} at={[-1.65, 1.05, -0.35]} r={0.04} />
      <group position={[-0.35, 1.15, 0.4]} rotation-y={0.5}>
        <Box size={[0.7, 0.08, 0.5]} color={paint.ink} />
        <Box size={[0.12, 0.4, 0.1]} color={paint.ink} at={[0, 0.05, -0.05]} />
        <group position={[0, 0.72, 0]} rotation-x={-0.2}>
          <Box size={[1.35, 0.98, 0.09]} color={paint.ink} at={[0, -0.49, 0]} />
          <Screen size={[1.23, 0.86]} draw={sale} at={[0, 0, 0.055]} />
        </group>
      </group>
      <group position={[1.05, 1.15, 0.35]} rotation-y={0.5}>
        <Box size={[0.52, 0.36, 0.52]} color={paint.red} r={0.08} />
        <group ref={paper} position={[0, 0.34, 0]}>
          <Box size={[0.34, 0.62, 0.02]} color={paint.white} r={0.005} turn={[-0.12, 0, 0]} />
        </group>
      </group>
      <Person at={[-0.35, 0, -0.85]} turn={0.3} shirt={paint.yellow} skin="#8a5a3c" hair="#1d1512" />
      <Person at={[1.0, 0, 1.75]} turn={-2.6} shirt={paint.red} skin="#d9a07a" hair="#4a2c1a" />
      <group position={[2.05, 0, 1.7]}>
        <Box size={[0.62, 0.4, 0.42]} color={paint.blue} r={0.06} />
        <Box size={[0.18, 0.5, 0.14]} color={paint.wood} at={[0.12, 0.2, 0]} turn={[0, 0, -0.2]} r={0.06} />
        <Cylinder radius={0.09} height={0.5} color={paint.leaf} at={[-0.14, 0.2, 0]} />
      </group>
    </Room>
  );
}
