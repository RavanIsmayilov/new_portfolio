import chainscopeImage from '@/assets/projects/chainscope.webp';
import orchestrixImage from '@/assets/projects/orchestrix.webp';
import unhookImage from '@/assets/projects/unhook.webp';
import { contacts } from '@/config/site';
import type { Project } from '@/types/project';

export const projects: readonly Project[] = [
  {
    slug: 'orchestrix',
    name: 'Orchestrix',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'RabbitMQ'],
    tone: 'dusk',
    image: orchestrixImage,
    repository: `${contacts.github}/orchestrix`,
    demo: 'https://orchestrix-eight.vercel.app',
  },
  {
    slug: 'chainscope',
    name: 'ChainScope',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    tone: 'slate',
    image: chainscopeImage,
    repository: `${contacts.github}/chainscope`,
    demo: 'https://chainscope-omega.vercel.app',
  },
  {
    slug: 'fieldsync-pro',
    name: 'FieldSync Pro',
    year: 2026,
    kind: 'personal',
    platform: 'mobile',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Dio'],
    tone: 'meadow',
    repository: `${contacts.github}/fieldsync_pro`,
  },
  {
    slug: 'unhook',
    name: 'Unhook',
    year: 2026,
    kind: 'hackathon',
    platform: 'web',
    stack: ['Next.js', 'Python', 'FastAPI', 'Telegram Bot'],
    tone: 'tide',
    image: unhookImage,
    repository: `${contacts.github}/unhook`,
    demo: 'https://unhook-hack.vercel.app',
  },
  {
    slug: 'realtimeops',
    name: 'RealtimeOps',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['.NET 10', 'Blazor', 'SignalR', 'PostgreSQL'],
    tone: 'ember',
    repository: `${contacts.github}/realtimeops`,
  },
  {
    slug: 'flowboard',
    name: 'FlowBoard',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Angular 21', 'Java 21', 'Spring Boot', 'PostgreSQL'],
    tone: 'iris',
    repository: `${contacts.github}/FlowBoard`,
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function findNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
