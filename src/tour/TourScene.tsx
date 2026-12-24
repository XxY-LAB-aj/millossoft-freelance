import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { Color, MathUtils, type DirectionalLight, type HemisphereLight, type PerspectiveCamera, type PointLight } from 'three';
import { fixedStop, tourState } from '../lib/tour';
import { Box } from './kit';
import { Office } from './Office';
import { Storefront } from './Storefront';
import { Till } from './Till';
import { Warehouse } from './Warehouse';

const FOV = 26;
const suns = ['#fff3dc', '#fff6de', '#ffffff', '#ffd2a6', '#8fb2ff'].map((c) => new Color(c));
const DEG = MathUtils.DEG2RAD;


function Rig({ track }: { track: HTMLElement }) {
  const { camera, size, pointer } = useThree();
  const sun = useRef<DirectionalLight>(null);
  const sky = useRef<HemisphereLight>(null);
  const lamp = useRef<PointLight>(null);
  const progress = useRef<number | null>(null);
  const sway = useRef(0);
  const fixed = useRef(fixedStop());

  useEffect(() => {
    const cam = camera as PerspectiveCamera;
    const aspect = size.width / size.height;
    // La maqueta cabe siempre en un cuadrado del lado menor, como en las imágenes fijas.
    cam.fov = aspect >= 1 ? FOV : (2 * Math.atan(Math.tan((FOV * DEG) / 2) / aspect)) / DEG;
    const shift = aspect > 1.15 && fixed.current === null ? -0.25 * size.width : 0;
    cam.setViewOffset(size.width, size.height, shift, 0, size.width, size.height);
    cam.updateProjectionMatrix();
  }, [camera, size]);

  useFrame((_, dt) => {
    const box = track.getBoundingClientRect();
    const goal = fixed.current !== null ? Number(fixed.current) / 4 : -box.top / Math.max(1, box.height - innerHeight);
    const wanted = MathUtils.clamp(goal, 0, 1);
    progress.current = progress.current === null ? wanted : MathUtils.damp(progress.current, wanted, 7, dt);
    sway.current = fixed.current !== null ? 0 : MathUtils.damp(sway.current, pointer.x * 3.5, 3, dt);

    const s = tourState(progress.current);
    const az = (s.azimuth + sway.current) * DEG;
    const polar = s.polar * DEG;
    const reach = s.focus * 3.6;
    const tx = Math.sin(s.azimuth * DEG) * reach;
    const tz = Math.cos(s.azimuth * DEG) * reach;
    camera.position.set(
      tx + s.distance * Math.sin(polar) * Math.sin(az),
      1.1 + s.distance * Math.cos(polar),
      tz + s.distance * Math.sin(polar) * Math.cos(az),
    );
    camera.lookAt(tx, 1.1, tz);

    const p = progress.current * 4;
    const i = Math.min(3, Math.floor(p));
    if (sun.current) {
      const a = az + 0.75;
      sun.current.position.set(Math.sin(a) * 12, 15, Math.cos(a) * 12);
      sun.current.color.lerpColors(suns[i], suns[i + 1], p - i);
      sun.current.intensity = MathUtils.lerp(2.5, 0.9, s.night);
    }
    if (sky.current) sky.current.intensity = MathUtils.lerp(1.75, 0.95, s.night);
    if (lamp.current) lamp.current.intensity = s.night * 24;
  });

  return (
    <>
      <hemisphereLight ref={sky} args={['#ffffff', '#d8c8b4']} />
      <directionalLight ref={sun} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10, 1, 45]} />
      </directionalLight>
      <pointLight ref={lamp} position={[-4.2, 3.2, 4.2]} color="#ffd27a" distance={12} />
    </>
  );
}

const rooms = [Till, Warehouse, Office, Storefront];

export default function TourScene({ track, onLost }: { track: HTMLElement; onLost: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    watch.observe(track);
    return () => watch.disconnect();
  }, [track]);

  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 1.75]}
      frameloop={visible ? 'always' : 'never'}
      camera={{ fov: FOV, near: 1, far: 90 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      eventSource={document.documentElement}
      eventPrefix="client"
      onCreated={({ gl }) => {
        // Si la tarjeta gráfica falla, vuelve la imagen fija.
        gl.domElement.addEventListener('webglcontextlost', () => {
          delete track.dataset.live;
          onLost();
        });
        requestAnimationFrame(() => requestAnimationFrame(() => (track.dataset.live = '')));
      }}
    >
      <Rig track={track} />
      <Box size={[12.7, 0.5, 12.7]} color="#fbfaf6" at={[0, -0.5, 0]} r={0.2} />
      {rooms.map((RoomModel, i) => (
        <group key={i} rotation-y={(i * Math.PI) / 2}>
          <RoomModel />
        </group>
      ))}
    </Canvas>
  );
}
