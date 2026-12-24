import { contacts } from '@/config/site';
import type { Language } from '@/types/repository';

function repository<const Slug extends string>(
  slug: Slug,
  name: string,
  language: Language,
  technology: string = language,
) {
  return { slug, name, language, technology, href: `${contacts.github}/${slug}` };
}

export const repositoryGroups = [
  {
    category: 'web',
    items: [
      repository('incidentops', 'IncidentOps', 'Java', 'Java + React'),
      repository('supportdesk-enterprise', 'SupportDesk', 'Java', 'Java + Next.js'),
    ],
  },
  {
    category: 'backend',
    items: [
      repository('bookify-platform-api', 'Bookify Platform API', 'TypeScript', 'NestJS'),
      repository('ledgercore', 'LedgerCore', 'Java', 'Spring Boot'),
      repository('accessgate', 'AccessGate', 'C#', '.NET'),
      repository('apisentinel', 'APISentinel', 'Python'),
      repository('hookforge', 'HookForge', 'Go'),
      repository('ordersphere-api', 'OrderSphere API', 'TypeScript', 'NestJS'),
      repository('docuflow', 'DocuFlow', 'Python', 'FastAPI'),
      repository('legacybridge', 'LegacyBridge', 'C#', '.NET'),
      repository('slotify', 'Slotify', 'Java', 'Spring Boot'),
      repository('stockguard-api', 'StockGuard API', 'TypeScript', 'NestJS'),
      repository('supperflow-api', 'SupportFlow API', 'TypeScript', 'Express'),
    ],
  },
  {
    category: 'mobile',
    items: [
      repository('eventpass', 'EventPass', 'Kotlin'),
      repository('spendscope', 'SpendScope', 'Kotlin'),
      repository('shelftrack', 'ShelfTrack', 'Kotlin'),
      repository('dart_secret', 'dart_secret', 'Dart'),
    ],
  },
  {
    category: 'desktop',
    items: [
      repository('mediavault', 'MediaVault', 'C#', 'WPF'),
      repository('invoicedesk', 'InvoiceDesk', 'C#', 'WinForms'),
    ],
  },
  {
    category: 'systems',
    items: [
      repository('quorumkv', 'QuorumKV', 'Go'),
      repository('novamq', 'NovaMQ', 'C++'),
      repository('edgeflow-gateway', 'EdgeFlow Gateway', 'Go'),
      repository('cacheforge', 'CacheForge', 'C++'),
      repository('backuppilot', 'BackupPilot', 'Python'),
      repository('routecore', 'RouteCore', 'C++'),
      repository('filerelay', 'FileRelay', 'Go'),
      repository('filescope', 'FileScope', 'C++'),
      repository('configpilot', 'ConfigPilot', 'Go'),
      repository('loglens-cli', 'LogLens CLI', 'C++'),
    ],
  },
  {
    category: 'data',
    items: [
      repository('fraud-detection-sql-engine', 'Fraud Detection Engine', 'SQL'),
      repository('datasentry', 'DataSentry', 'Python'),
      repository('sql-performance-optimization-lab', 'SQL Performance Lab', 'SQL'),
      repository('retail-etl-analytics-sql', 'Retail ETL Analytics', 'SQL'),
      repository('banking-analytics', 'Banking Analytics', 'SQL'),
      repository('e-commerce-analytics-sql', 'E-commerce Analytics', 'SQL'),
      repository('business-request-sql-reporting', 'Business Request Reporting', 'SQL'),
    ],
  },
] as const;
