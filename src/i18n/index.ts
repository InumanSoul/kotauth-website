import en from './en';
import es from './es';
import pt from './pt';
import type { Translations } from './en';

export type Locale = 'en' | 'es' | 'pt-br';
export type { Translations };

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'es', 'pt-br'];

/** Language menu entries: native name and short code, as in the design. */
export const localeMenu: Record<Locale, { name: string; code: string }> = {
  en: { name: 'English', code: 'EN' },
  es: { name: 'Español', code: 'ES' },
  'pt-br': { name: 'Português (BR)', code: 'PT' },
};

const translations: Record<Locale, Translations> = { en, es, 'pt-br': pt };

export function t(locale: string | undefined): Translations {
  const l = (locale ?? defaultLocale) as Locale;
  return translations[l] ?? translations[defaultLocale];
}

/**
 * Site path for a locale, always with a trailing slash: the host serves /features/ and
 * redirects /features to it, so links, canonicals and the sitemap all use the slash form.
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  const clean = path.replace(/\/+$/, '');
  const full = locale === defaultLocale ? clean : `/${locale}${clean}`;
  return `${full}/`;
}

const localeTags: Record<Locale, string> = { en: 'en-US', es: 'es-ES', 'pt-br': 'pt-BR' };

/** Formats an ISO date (YYYY-MM-DD) in the locale's long form, e.g. "December 8, 2026". */
export function formatDate(isoDate: string, locale: Locale): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat(localeTags[locale] ?? 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function getAlternateLinks(path: string) {
  return locales.map((l) => ({
    locale: l,
    href: getLocalizedPath(path, l),
  }));
}

export function stripLocalePrefix(pathname: string): string {
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (pathname === `/${l}` || pathname === `/${l}/`) return '/';
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

/** Static paths for a page that exists once under src/pages/[...lang]/. */
export function localeStaticPaths() {
  return locales.map((l) => ({ params: { lang: l === defaultLocale ? undefined : l } }));
}
