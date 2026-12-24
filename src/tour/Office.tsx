import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Box, Cylinder, paint, Person, Room, round, Screen, type } from './kit';

const board = (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, paint.white);
  const cols: [string, string, number][] = [['Nuevos', paint.red, 3], ['En curso', paint.yellow, 2], ['Cerrados', paint.teal, 3]];
  const cw = (w - 64) / 3;
  cols.forEach(([name, color, n], i) => {
    const x = 16 + i * (cw + 16);
    c.fillStyle = paint.ink;
    c.font = type(26, 800);
    c.fillText(name, x + 2, 40);
    for (let k = 0; k < n; k++) round(c, x, 60 + k * 78, cw, 66, 10, color);
  });
};

const bubble = (text: string, fill: string, color: string) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  round(c, 0, 0, w, h, 0, fill);
  c.fillStyle = color;
  c.font = type(74, 800);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, w / 2, h / 2 + 4);
};
const messages = [
  { draw: bubble('¿Tienen?', paint.white, paint.ink), color: paint.white, at: [-1.0, 2.35, 0.1] as const },
  { draw: bubble('¡Hoy va!', paint.teal, paint.white), color: paint.teal, at: [0.65, 3.0, -0.3] as const },
  { draw: bubble('Gracias', paint.yellow, paint.ink), color: paint.yellow, at: [1.95, 2.3, 0.5] as const },
];

function Desk({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <Box size={[2.1, 0.1, 1.05]} color={paint.wood} at={[0, 0.88, 0]} r={0.04} />
      {[-0.95, 0.95].map((s) => (
        <Box key={s} size={[0.1, 0.9, 0.95]} color={paint.white} at={[s, 0, 0]} r={0.02} />
      ))}
      <Box size={[0.55, 0.04, 0.2]} color={paint.white} at={[0, 0.98, -0.2]} r={0.02} />
    </group>
  );
}

export function Office() {
  const chat = useRef<Group>(null);
  useFrame(({ clock }) => {
    chat.current?.children.forEach((b, i) => {
      b.position.y = messages[i].at[1] + Math.sin(clock.elapsedTime * 1.1 + i * 2.1) * 0.08;
    });
  });
  return (
    <Room wall={paint.pink} floor="#e8d3bd">
      <group position={[0.35, 1.0, -2.78]}>
        <Box size={[3.4, 1.7, 0.08]} color={paint.ink} r={0.05} />
        <Screen size={[3.24, 1.54]} draw={board} at={[0, 0.85, 0.05]} />
      </group>
      <Desk x={-0.75} />
      <Desk x={1.5} />
      <Person at={[-0.75, 0, -0.85]} turn={0.2} shirt={paint.teal} skin="#c98e68" hair="#2b1a12" seated />
      <Person at={[1.5, 0, -0.85]} turn={0.1} shirt={paint.white} skin="#7a4d31" hair="#17110e" seated />
      <Box size={[0.75, 0.5, 0.05]} color={paint.ink} at={[-0.35, 0.98, 0.18]} turn={[0.25, 0.25, 0]} r={0.03} />
      <Box size={[0.75, 0.5, 0.05]} color={paint.ink} at={[1.75, 0.98, 0.18]} turn={[0.25, 0.25, 0]} r={0.03} />
      <Cylinder radius={0.09} height={0.18} color={paint.red} at={[-1.45, 0.98, 0.2]} />
      <group ref={chat}>
        {messages.map((m) => (
          <group key={m.color} position={[...m.at]} rotation-y={Math.PI / 4}>
            <Box size={[1.35, 0.56, 0.16]} color={m.color} at={[0, -0.28, 0]} r={0.08} />
            <Box size={[0.2, 0.2, 0.14]} color={m.color} at={[-0.35, -0.42, 0]} turn={[0, 0, 0.78]} r={0.02} />
            <Screen size={[1.18, 0.42]} draw={m.draw} at={[0, 0, 0.085]} />
          </group>
        ))}
      </group>
      <group position={[-2.3, 0, 1.9]}>
        <Cylinder radius={0.25} top={0.33} height={0.5} color={paint.red} />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.26) * 0.2, 0.95 + (i % 2) * 0.2, Math.sin(i * 1.26) * 0.2]} rotation={[Math.sin(i * 1.26) * 0.45, 0, -Math.cos(i * 1.26) * 0.45]} scale={[0.16, 0.55, 0.16]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color={paint.leaf} roughness={0.8} />
          </mesh>
        ))}
      </group>
      <Cylinder radius={1.15} height={0.04} color={paint.yellow} at={[0.7, 0, 1.75]} />
      <Box size={[1.5, 0.42, 0.7]} color={paint.blue} at={[0.7, 0.06, 1.85]} r={0.14} />
      <Box size={[1.5, 0.75, 0.24]} color={paint.blue} at={[0.7, 0.06, 1.5]} r={0.1} />
    </Room>
  );
}
