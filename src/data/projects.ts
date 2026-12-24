import chainscopeImage from '@/assets/projects/chainscope-overview.webp';
import orchestrixImage from '@/assets/projects/orchestrix.webp';
import unhookImage from '@/assets/projects/unhook.webp';
import { contacts } from '@/config/site';
import type { Project } from '@/types/project';

export const projects: readonly Project[] = [
  {
    slug: 'orchestrix',
    name: 'Orchestrix',
    category: 'web',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'RabbitMQ'],
    screenshot: orchestrixImage,
    repository: `${contacts.github}/orchestrix`,
    demo: 'https://orchestrix-eight.vercel.app',
  },
  {
    slug: 'fieldsync-pro',
    name: 'FieldSync Pro',
    category: 'mobile',
    year: 2026,
    kind: 'personal',
    platform: 'mobile',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Dio'],
    repository: `${contacts.github}/fieldsync_pro`,
  },
  {
    slug: 'realtimeops',
    name: 'RealtimeOps',
    category: 'web',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['.NET 10', 'Blazor', 'SignalR', 'PostgreSQL'],
    repository: `${contacts.github}/realtimeops`,
  },
  {
    slug: 'unhook',
    name: 'Unhook',
    category: 'web',
    year: 2026,
    kind: 'hackathon',
    platform: 'web',
    stack: ['Next.js', 'Python', 'FastAPI', 'Telegram Bot'],
    screenshot: unhookImage,
    repository: `${contacts.github}/unhook`,
    demo: 'https://unhook-hack.vercel.app',
  },
  {
    slug: 'chainscope',
    name: 'ChainScope',
    category: 'web',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    screenshot: chainscopeImage,
    repository: `${contacts.github}/chainscope`,
    demo: 'https://chainscope-omega.vercel.app',
  },
  {
    slug: 'flowboard',
    name: 'FlowBoard',
    category: 'web',
    year: 2026,
    kind: 'personal',
    platform: 'web',
    stack: ['Angular 21', 'Java 21', 'Spring Boot', 'PostgreSQL'],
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
