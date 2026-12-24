import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { type Locale, routing } from './routing';

export function resolveLocale(value: string): Locale {
  if (!hasLocale(routing.locales, value)) {
    notFound();
  }

  setRequestLocale(value);
  return value;
}
