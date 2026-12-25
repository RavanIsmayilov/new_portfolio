import { useTranslations } from 'next-intl';
import { useWorkItems } from './use-work-items';
import { WorkExplorer } from './work-explorer';

export function WorkContent() {
  const t = useTranslations();
  const items = useWorkItems();

  return (
    <>
      <h1 className="sr-only">{t('site.title')}</h1>
      <WorkExplorer
        items={items}
        allLabel={t('work.categories.all')}
        labels={{
          filter: t('work.filter'),
          list: t('work.list'),
          open: t('work.open'),
          demo: t('project.demo'),
          repository: t('project.repository'),
        }}
      />
    </>
  );
}
