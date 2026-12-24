import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Box, Cylinder, paint, Person, Room, round, Screen, type, type Vec3 } from './kit';

const stock = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, paint.ink);
  c.fillStyle = paint.white;
  c.font = type(44, 800);
  c.fillText('Existencias', 32, 66);
  [[0.9, paint.teal], [0.62, paint.yellow], [0.18, paint.red], [0.75, paint.teal]].forEach(([v, color], i) => {
    round(c, 32, 104 + i * 58, w - 64, 34, 10, '#2a3d5c');
    round(c, 32, 104 + i * 58, (w - 64) * (v as number), 34, 10, color as string);
  });
};

function Carton({ at, s = 0.6, turn = 0, color = paint.card }: { at: Vec3; s?: number; turn?: number; color?: string }) {
  return (
    <Box size={[s, s * 0.8, s]} color={color} at={at} turn={[0, turn, 0]} r={0.03}>
      <Box size={[s * 0.18, s * 0.815, s * 1.01]} color="#f0d2a4" r={0.01} />
    </Box>
  );
}

function Rack({ filled }: { filled: number[][] }) {
  return (
    <group>
      {[-2.05, 0, 2.05].map((x) => (
        <Box key={x} size={[0.1, 2.75, 0.8]} color={paint.blue} at={[x, 0, 0]} r={0.02} />
      ))}
      {filled.map((row, level) => (
        <group key={level} position-y={0.22 + level * 0.92}>
          <Box size={[4.2, 0.09, 0.8]} color={paint.red} r={0.02} />
          {row.map((s, i) => s > 0 && <Carton key={i} s={s} at={[-1.7 + i * 0.68, 0.09, 0]} turn={(i % 3) * 0.06 - 0.05} />)}
        </group>
      ))}
    </group>
  );
}

export function Warehouse() {
  const belt = useRef<Group>(null);
  useFrame(({ clock }) => {
    belt.current?.children.forEach((box, i) => {
      box.position.x = ((clock.elapsedTime * 0.45 + i * 1.2) % 3.6) - 1.8;
    });
  });
  return (
    <Room wall={paint.white} floor="#c9d3da">
      <group position={[0.45, 0, -2.35]}>
        <Rack filled={[[0.6, 0.55, 0.6, 0, 0.6, 0.5], [0.5, 0.6, 0, 0.6, 0.55, 0.6], [0.6, 0, 0.5, 0.6, 0.6, 0]]} />
      </group>
      <group position={[-2.35, 0, 0.55]} rotation-y={Math.PI / 2}>
        <Rack filled={[[0.55, 0.6, 0, 0.6, 0.6, 0.5], [0, 0.6, 0.6, 0.5, 0, 0.6], [0.6, 0.5, 0, 0, 0.6, 0.6]]} />
      </group>
      <group position={[0.75, 0, 0.45]}>
        <Box size={[4, 0.16, 0.85]} color={paint.ink} at={[0, 0.62, 0]} r={0.07} />
        {[-1.7, 0, 1.7].map((x) => (
          <Box key={x} size={[0.12, 0.64, 0.7]} color={paint.yellow} at={[x, 0, 0]} r={0.02} />
        ))}
        <group ref={belt} position-y={0.78}>
          {[0, 1, 2].map((i) => (
            <group key={i}>
              <Carton at={[0, 0, 0]} s={0.58} color={i === 1 ? paint.yellow : paint.card} />
            </group>
          ))}
        </group>
      </group>
      <group position={[2.1, 0, 2.05]} rotation-y={0.7}>
        <Cylinder radius={0.3} height={0.06} color={paint.ink} />
        <Cylinder radius={0.05} height={1.2} color={paint.steel} />
        <group position={[0, 1.45, 0]} rotation-x={-0.25}>
          <Box size={[1.2, 0.86, 0.08]} color={paint.white} at={[0, -0.43, 0]} />
          <Screen size={[1.08, 0.74]} draw={stock} at={[0, 0, 0.05]} />
        </group>
      </group>
      <Box size={[1.4, 0.14, 1.2]} color={paint.wood} at={[-0.5, 0, 2.05]} r={0.02} />
      <Carton at={[-0.8, 0.14, 2.05]} s={0.62} />
      <Carton at={[-0.14, 0.14, 2.0]} s={0.6} turn={0.1} />
      <Carton at={[-0.5, 0.64, 2.05]} s={0.6} turn={-0.12} />
      <Person at={[1.1, 0, 1.75]} turn={0.4} shirt={paint.red} skin="#6b4329" hair="#14100e" />
    </Room>
  );
}
