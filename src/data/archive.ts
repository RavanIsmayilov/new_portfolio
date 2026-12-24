import { contacts } from '@/config/site';

export const archive = [
  {
    key: 'bookify',
    name: 'Bookify Platform API',
    technology: 'NestJS',
    href: `${contacts.github}/bookify-platform-api`,
  },
  {
    key: 'supportdesk',
    name: 'SupportDesk Enterprise',
    technology: 'Java',
    href: `${contacts.github}/supportdesk-enterprise`,
  },
  {
    key: 'quorumkv',
    name: 'QuorumKV',
    technology: 'Go',
    href: `${contacts.github}/quorumkv`,
  },
  {
    key: 'edgeflow',
    name: 'EdgeFlow Gateway',
    technology: 'Go',
    href: `${contacts.github}/edgeflow-gateway`,
  },
  {
    key: 'eventpass',
    name: 'EventPass',
    technology: 'Kotlin',
    href: `${contacts.github}/eventpass`,
  },
  {
    key: 'spendscope',
    name: 'SpendScope',
    technology: 'Kotlin',
    href: `${contacts.github}/spendscope`,
  },
  {
    key: 'dartSecret',
    name: 'dart_secret',
    technology: 'Dart',
    href: `${contacts.github}/dart_secret`,
  },
] as const;

export type ArchiveItem = (typeof archive)[number];
