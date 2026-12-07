import { ArrowLeft, Calculator, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-[#0F1115]/92">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="/caixa-pratica/"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CaixaPrática</span>
          </a>

          <a
            href="/"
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
          className="flex items-center gap-2.5 shrink-0"
        >
          <a
            href="/caixa-pratica/guias/"
            className="hidden text-xs font-medium text-slate-600 transition-colors hover:text-[#171A3B] dark:text-slate-400 dark:hover:text-[#00C9A7] sm:inline whitespace-nowrap"
          >
            Guias práticos
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={
              isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'
            }
            title={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span className="hidden xs:inline sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#171A3B]" aria-hidden="true" />
                <span className="hidden xs:inline sm:inline">Escuro</span>
              </>
            )}
          </button>

          <a
            href="/caixa-pratica/"
            className="inline-flex min-h-[38px] items-center rounded-lg bg-[#171A3B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#10122B] dark:bg-[#00C9A7] dark:text-[#06211C] dark:hover:bg-[#00B395] whitespace-nowrap shrink-0"
          >
            Mais ferramentas
          </a>
        </nav>
      </div>
    </header>
  );
}
