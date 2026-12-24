import { expect, test } from 'vitest';
import { canRender3D } from './capability';

const good = { webgl: true, reducedMotion: false, saveData: false };

test('a capable device gets the 3D scene', () => {
  expect(canRender3D(good)).toBe(true);
  expect(canRender3D({ ...good, effectiveType: '4g', deviceMemory: 4 })).toBe(true);
});

test.each([
  ['no WebGL', { webgl: false }],
  ['reduced motion', { reducedMotion: true }],
  ['data saver', { saveData: true }],
  ['slow network', { effectiveType: '3g' }],
  ['very little memory', { deviceMemory: 1 }],
])('%s falls back to still images', (_, change) => {
  expect(canRender3D({ ...good, ...change })).toBe(false);
});
