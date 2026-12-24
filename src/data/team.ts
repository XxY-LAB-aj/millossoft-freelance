import type { ImageMetadata } from 'astro';
import andy from '../assets/andy-torres.webp';

export type Member = {
  name: string;
  role: string;
  bio: string;
  photo: ImageMetadata;
  links: { label: string; href: string }[];
};

/** Añade aquí a cada integrante. La sección se ordena sola. */
export const team: Member[] = [
  {
    name: 'Andy Torres',
    role: 'Desarrollo full stack y dirección técnica',
    bio: 'APIs, datos e interfaces que un equipo puede mantener. Ha trabajado en Voy Pa Ti, Jade Technology Group, Tecopos y Citmatel.',
    photo: andy,
    links: [
      { label: 'GitHub', href: 'https://github.com/Andywrld' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andy-torres-9a1136259/' },
    ],
  },
];
