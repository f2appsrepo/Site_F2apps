export type SiteLocale = 'pt' | 'en' | 'es';

export function detectLocaleFromPath(pathname: string): SiteLocale {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  if (pathname === '/es' || pathname.startsWith('/es/')) {
    return 'es';
  }
  return 'pt';
}

export function getLocalizedSitePath(
  targetLocale: SiteLocale,
  hash = '',
): string {
  const suffix = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
  if (targetLocale === 'en') return `/en/${suffix}`;
  if (targetLocale === 'es') return `/es/${suffix}`;
  return `/${suffix}`;
}

export function getLocalizedCaixaPraticaPath(
  targetLocale: SiteLocale,
  subpath = '',
): string {
  const cleanSub = subpath.replace(/^\/+/, '');
  const base =
    targetLocale === 'en'
      ? '/en/caixa-pratica/'
      : targetLocale === 'es'
        ? '/es/caixa-pratica/'
        : '/caixa-pratica/';
  return cleanSub ? `${base}${cleanSub}` : base;
}
