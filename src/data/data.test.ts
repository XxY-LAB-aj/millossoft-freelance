import { expect, test } from 'vitest';
import { findProject, projects } from './projects';
import { services } from './services';
import { team } from './team';

test('slugs are unique and findable; unknown ones are not', () => {
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  projects.forEach((p) => expect(findProject(p.slug)).toBe(p));
  expect(findProject('no-existe')).toBeUndefined();
  expect(findProject(undefined)).toBeUndefined();
});

test('every external link is https', () => {
  const urls = [...projects.flatMap((p) => p.url ?? []), ...team.flatMap((m) => m.links.map((l) => l.href))];
  urls.forEach((u) => expect(u).toMatch(/^https:\/\//));
});

test('a service only points to a project that exists', () => {
  services.forEach((s) => s.project && expect(findProject(s.project)).toBeDefined());
});
