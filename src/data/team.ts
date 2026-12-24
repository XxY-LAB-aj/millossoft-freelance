import type { ImageMetadata } from 'astro';
import andy from '../assets/andy-torres.webp';
import jose from '../assets/jose.webp';

export type Member = {
  name: string;
  role: string;
  bio?: string;
  photo: ImageMetadata;
  links: { label: string; href: string }[];
};

/** Añade aquí a cada integrante. La sección se ordena sola. */
export const team: Member[] = [
  {
    name: 'Andy Torres',
    role: 'Desarrollo full stack y dirección técnica',
    photo: andy,
    links: [
      { label: 'GitHub', href: 'https://github.com/Andywrld' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andy-torres-9a1136259/' },
    ],
  },
  {
    name: 'Jose',
    role: 'Desarrollo full stack y dirección técnica',
    photo: jose,
    links: [],
  },
];
