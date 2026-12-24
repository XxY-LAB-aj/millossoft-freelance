import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Box, Cylinder, paint, Room, round, Screen, type } from './kit';

const shop = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, paint.white);
  round(c, 0, 0, w, 150, 0, paint.red);
  c.fillStyle = paint.white;
  c.font = type(66, 800);
  c.fillText('Tu tienda', 36, 104);
  const tones = [paint.yellow, paint.pink, paint.teal, paint.blue];
  tones.forEach((t, i) => {
    const x = 36 + (i % 2) * 228;
    const y = 190 + Math.floor(i / 2) * 270;
    round(c, x, y, 212, 180, 20, t);
    round(c, x, y + 194, 130, 24, 8, paint.ink);
    round(c, x, y + 226, 80, 20, 8, '#a9b3c2');
  });
  round(c, 36, h - 150, w - 72, 104, 26, paint.ink);
  c.fillStyle = paint.white;
  c.font = type(52, 800);
  c.textAlign = 'center';
  c.fillText('Comprar', w / 2, h - 80);
};

const sign = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, paint.yellow);
  c.fillStyle = paint.ink;
  c.font = type(66, 800);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('MILLOSSOFT', w / 2, h / 2 + 4);
};

const windowGlow = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, '#ffe08a');
  for (let i = 0; i < 9; i++) round(c, 20 + i * 55, h - 70 - (i % 3) * 34, 40, 70 + (i % 3) * 34, 8, ['#e2492f', '#1f8f8a', '#c98d5a'][i % 3]);
  round(c, 0, h * 0.42, w, 10, 0, '#c98d5a');
  for (let i = 0; i < 8; i++) round(c, 34 + i * 60, h * 0.42 - 50 - (i % 2) * 22, 36, 50 + (i % 2) * 22, 8, ['#3f7fd0', '#f5b5a8', '#e2492f'][i % 3]);
};

export function Storefront() {
  const parcels = useRef<Group>(null);
  useFrame(({ clock }) => {
    parcels.current?.children.forEach((p, i) => {
      const t = (clock.elapsedTime * 0.16 + i / 4) % 1;
      p.position.set(0.9 + t * 0.6, 1.9 + Math.sin(t * Math.PI) * 1.7 - t * 0.9, -0.95 + t * 2.3);
      p.rotation.set(t * 2, t * 5, 0);
      p.scale.setScalar(Math.min(1, t * 8, (1 - t) * 8));
    });
  });
  return (
    <Room wall="#f7e7c4" floor="#b9c4c9">
      <group position={[-2.72, 0, 0.1]} rotation-y={Math.PI / 2}>
        <Box size={[2.9, 1.5, 0.12]} color={paint.ink} at={[-0.75, 0.55, 0]} r={0.04} />
        <Screen size={[2.7, 1.32]} draw={windowGlow} at={[-0.75, 1.3, 0.07]} />
        <Box size={[1.25, 2.05, 0.12]} color={paint.teal} at={[1.6, 0, 0]} r={0.04} />
        {[0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((y) => (
          <Box key={y} size={[1.1, 0.05, 0.06]} color="#176e6a" at={[1.6, y, 0.07]} r={0.01} />
        ))}
        <group position={[0, 2.12, 0.5]} rotation-x={0.42}>
          {Array.from({ length: 12 }, (_, i) => (
            <Box key={i} size={[0.42, 0.08, 1.15]} color={i % 2 ? paint.white : paint.red} at={[-2.31 + i * 0.42, 0, 0]} r={0.02} />
          ))}
        </group>
        <Box size={[3.2, 0.66, 0.16]} color={paint.ink} at={[0, 2.6, 0]} r={0.06} />
        <Screen size={[3.02, 0.5]} draw={sign} at={[0, 2.93, 0.09]} />
      </group>
      <group position={[0.55, 0, -1.35]} rotation-y={Math.PI / 3.4}>
        <Box size={[1.62, 3.0, 0.2]} color={paint.ink} r={0.16} />
        <Screen size={[1.42, 2.72]} draw={shop} at={[0, 1.5, 0.105]} />
      </group>
      <group ref={parcels}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <Box size={[0.46, 0.38, 0.46]} color={i % 2 ? paint.yellow : paint.card} at={[0, -0.19, 0]} r={0.03}>
              <Box size={[0.09, 0.39, 0.47]} color={paint.red} r={0.01} />
            </Box>
          </group>
        ))}
      </group>
      <group position={[1.35, 0, 1.75]} rotation-y={0.55}>
        {[-0.55, 0.55].map((x) => (
          <Cylinder key={x} radius={0.27} height={0.16} color={paint.ink} at={[x, 0.27, 0.08]} turn={[-Math.PI / 2, 0, 0]} />
        ))}
        <Box size={[1.05, 0.2, 0.34]} color={paint.red} at={[0, 0.34, 0]} r={0.09} />
        <Box size={[0.5, 0.36, 0.32]} color={paint.red} at={[-0.35, 0.44, 0]} r={0.1} />
        <Box size={[0.66, 0.6, 0.56]} color={paint.yellow} at={[-0.42, 0.8, 0]} r={0.05} />
        <Box size={[0.12, 0.85, 0.26]} color={paint.red} at={[0.52, 0.34, 0]} turn={[0, 0, 0.18]} r={0.05} />
        <Box size={[0.08, 0.08, 0.7]} color={paint.ink} at={[0.38, 1.14, 0]} r={0.03} />
      </group>
      <Cylinder radius={0.07} height={3.1} color={paint.ink} at={[2.35, 0, -2.3]} />
      <mesh position={[2.35, 3.25, -2.3]}>
        <sphereGeometry args={[0.24, 20, 16]} />
        <meshBasicMaterial color="#ffe9a8" />
      </mesh>
    </Room>
  );
}
