import { contacts } from '@/config/site';

export const archive = [
  {
    key: 'bookify',
    category: 'backend',
    name: 'Bookify Platform API',
    technology: 'NestJS',
    href: `${contacts.github}/bookify-platform-api`,
  },
  {
    key: 'supportdesk',
    category: 'backend',
    name: 'SupportDesk Enterprise',
    technology: 'Java',
    href: `${contacts.github}/supportdesk-enterprise`,
  },
  {
    key: 'quorumkv',
    category: 'infrastructure',
    name: 'QuorumKV',
    technology: 'Go',
    href: `${contacts.github}/quorumkv`,
  },
  {
    key: 'edgeflow',
    category: 'infrastructure',
    name: 'EdgeFlow Gateway',
    technology: 'Go',
    href: `${contacts.github}/edgeflow-gateway`,
  },
  {
    key: 'eventpass',
    category: 'mobile',
    name: 'EventPass',
    technology: 'Kotlin',
    href: `${contacts.github}/eventpass`,
  },
  {
    key: 'spendscope',
    category: 'mobile',
    name: 'SpendScope',
    technology: 'Kotlin',
    href: `${contacts.github}/spendscope`,
  },
  {
    key: 'dartSecret',
    category: 'mobile',
    name: 'dart_secret',
    technology: 'Dart',
    href: `${contacts.github}/dart_secret`,
  },
] as const;

export const archiveFilters = ['all', 'backend', 'infrastructure', 'mobile'] as const;

export type ArchiveFilter = (typeof archiveFilters)[number];

export type ArchiveCategory = Exclude<ArchiveFilter, 'all'>;

export type ArchiveItem = (typeof archive)[number];
