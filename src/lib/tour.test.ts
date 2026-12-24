import { expect, test } from 'vitest';
import { STOPS, tourState } from './tour';

const last = STOPS.length - 1;

test('each stop rests exactly on its own camera and colour', () => {
  STOPS.forEach((stop, i) => {
    const s = tourState(i / last);
    expect(s.index).toBe(i);
    expect(s.azimuth).toBeCloseTo(stop.azimuth);
    expect(s.distance).toBeCloseTo(stop.distance);
    expect(s.background).toBe(stop.background);
  });
});

test('progress outside 0-1 or not a number is held at the ends', () => {
  expect(tourState(-3)).toEqual(tourState(0));
  expect(tourState(9)).toEqual(tourState(1));
  expect(tourState(NaN)).toEqual(tourState(0));
});

test('the camera always turns the same way and night only falls at the end', () => {
  const samples = Array.from({ length: 101 }, (_, i) => tourState(i / 100));
  for (let i = 1; i < samples.length; i++) {
    expect(samples[i].azimuth).toBeGreaterThanOrEqual(samples[i - 1].azimuth - 1e-9);
  }
  expect(tourState(3 / last).night).toBe(0);
  expect(tourState(1).night).toBe(1);
});
