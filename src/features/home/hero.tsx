import { useTranslations } from 'next-intl';
import { CareerSummary } from './career-summary';

export function Hero() {
  const t = useTranslations('home');

  return (
    <section className="grid items-end gap-10 pt-20 pb-12 md:pt-40 lg:grid-cols-2">
      <h1 className="text-balance font-serif text-display">
        {t.rich('headline', { em: (chunks) => <em>{chunks}</em> })}
      </h1>
      <CareerSummary />
    </section>
  );
}
