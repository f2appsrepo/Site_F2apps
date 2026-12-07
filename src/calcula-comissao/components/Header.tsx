import { ArrowLeft, Calculator, Moon, Sun } from 'lucide-react';
import {
  SiteLocale,
  getLocalizedCaixaPraticaPath,
  getLocalizedSitePath,
} from '../../i18n/locale';
import { CommissionDictionary } from '../i18n';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  dict: CommissionDictionary;
}

const LOCALES: Array<{ code: SiteLocale; label: string; title: string }> = [
  { code: 'pt', label: 'PT', title: 'Português' },
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'es', label: 'ES', title: 'Español' },
];

export function Header({ theme, onToggleTheme, dict }: HeaderProps) {
  const isDark = theme === 'dark';
  const hubHref = getLocalizedCaixaPraticaPath(dict.locale);
  const homeHref = getLocalizedSitePath(dict.locale);
  const guidesHref = getLocalizedCaixaPraticaPath(dict.locale, 'guias/');

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-[#0F1115]/92">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <a
            href={hubHref}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CaixaPrática</span>
          </a>

          <a
            href={homeHref}
            className="hidden items-center gap-2 text-sm font-bold text-[#171A3B] dark:text-[#F3F4F6] sm:inline-flex whitespace-nowrap shrink-0"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#171A3B] text-white dark:bg-[#00C9A7] dark:text-[#06211C]">
              <Calculator className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>F2apps</span>
          </a>
        </div>

        <nav
          aria-label="Navegação rápida"
          className="flex items-center gap-2 shrink-0"
        >
          <a
            href={guidesHref}
            className="hidden text-xs font-medium text-slate-600 transition-colors hover:text-[#171A3B] dark:text-slate-400 dark:hover:text-[#00C9A7] md:inline whitespace-nowrap"
          >
            {dict.nav.guides}
          </a>

          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-white/15 dark:bg-[#161922]"
          >
            {LOCALES.map((loc) => {
              const active = dict.locale === loc.code;
              return (
                <a
                  key={loc.code}
                  href={getLocalizedCaixaPraticaPath(
                    loc.code,
                    'calcula-comissao/',
                  )}
                  hrefLang={loc.code === 'pt' ? 'pt-BR' : loc.code}
                  lang={loc.code === 'pt' ? 'pt-BR' : loc.code}
                  title={loc.title}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[28px] items-center rounded-md px-1.5 py-0.5 text-[11px] font-bold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#171A3B] text-white dark:bg-[#00C9A7] dark:text-[#06211C]'
                      : 'text-slate-600 hover:text-[#171A3B] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {loc.label}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? dict.nav.toLightAria : dict.nav.toDarkAria}
            title={isDark ? dict.nav.toLightAria : dict.nav.toDarkAria}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline">{dict.nav.themeLight}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#171A3B]" aria-hidden="true" />
                <span className="hidden sm:inline">{dict.nav.themeDark}</span>
              </>
            )}
          </button>

          <a
            href={hubHref}
            className="hidden min-h-[36px] items-center rounded-lg bg-[#171A3B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#10122B] dark:bg-[#00C9A7] dark:text-[#06211C] dark:hover:bg-[#00B395] sm:inline-flex whitespace-nowrap shrink-0"
          >
            {dict.nav.moreTools}
          </a>
        </nav>
      </div>
    </header>
  );
}
