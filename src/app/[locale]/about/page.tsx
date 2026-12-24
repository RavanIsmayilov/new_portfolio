import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { PageIntro } from '@/components/ui/page-intro';
import { createPageMetadata } from '@/config/metadata';
import { AchievementList } from '@/features/about/achievement-list';
import { EducationList } from '@/features/about/education-list';
import { ExperienceList } from '@/features/about/experience-list';
import { SkillList } from '@/features/about/skill-list';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  return createPageMetadata({
    locale,
    href: '/about',
    title: t('metaTitle'),
    description: t('description'),
  });
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  resolveLocale((await params).locale);

  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations('about');

  return (
    <Container>
      <PageIntro title={t('title')} description={t('description')} />
      <div className="space-y-20">
        <ExperienceList />
        <SkillList />
        <EducationList />
        <AchievementList />
      </div>
    </Container>
  );
}
