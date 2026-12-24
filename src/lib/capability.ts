export type DeviceEnv = {
  webgl: boolean;
  reducedMotion: boolean;
  saveData: boolean;
  effectiveType?: string;
  deviceMemory?: number;
};

/** La maqueta 3D es un extra: ante la duda, imagen fija. */
export function canRender3D(env: DeviceEnv) {
  if (!env.webgl || env.reducedMotion || env.saveData) return false;
  if (env.effectiveType && env.effectiveType !== '4g') return false;
  return env.deviceMemory === undefined || env.deviceMemory >= 2;
}

export function readDeviceEnv(): DeviceEnv {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  let webgl = false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    webgl = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl = false;
  }
  return {
    webgl,
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    saveData: nav.connection?.saveData ?? false,
    effectiveType: nav.connection?.effectiveType,
    deviceMemory: nav.deviceMemory,
  };
}
