import React, { useEffect, useRef, useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import {
  CommissionFieldErrors,
  CommissionFieldKey,
  CommissionRawFields,
  CommissionResult,
  calculateCommission,
  parseBrazilianNumber,
  validateCommissionFields,
} from './utils/commission';
import { CalculatorFooter } from './components/CalculatorFooter';
import { CommissionCalculatorCard } from './components/CommissionCalculatorCard';
import { CommissionResultCard } from './components/CommissionResultCard';
import { Header } from './components/Header';
import { FooterModalTopic, InfoModal } from './components/InfoModal';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'cp-theme';

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

const EMPTY_FIELDS: CommissionRawFields = {
  totalSales: '',
  commissionPercent: '',
  bonusGoal: '',
  bonusAmount: '',
};

export function CalculaComissaoApp() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [fields, setFields] = useState<CommissionRawFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<CommissionFieldErrors>({});
  const [result, setResult] = useState<CommissionResult | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [activeModal, setActiveModal] = useState<FooterModalTopic | null>(null);

  const firstInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.dataset.cpTheme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0f1115' : '#171A3B');
    }
  }, [theme]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === THEME_STORAGE_KEY &&
        (event.newValue === 'light' || event.newValue === 'dark')
      ) {
        setTheme(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleFieldChange = (field: CommissionFieldKey, value: string) => {
    const nextFields = { ...fields, [field]: value };
    setFields(nextFields);

    const parsedSingle = parseBrazilianNumber(value);
    if (parsedSingle !== null && !Number.isNaN(parsedSingle) && parsedSingle < 0) {
      setErrors((prev) => ({
        ...prev,
        [field]: 'Informe um valor maior ou igual a zero.',
      }));
      setResult(null);
      return;
    }

    if (hasSubmitted) {
      const validation = validateCommissionFields(nextFields);
      setErrors(validation.errors);
      if (validation.isValid && validation.parsedValues) {
        setResult(calculateCommission(validation.parsedValues));
      } else {
        setResult(null);
      }
    } else if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);

    const validation = validateCommissionFields(fields);
    setErrors(validation.errors);

    if (!validation.isValid || !validation.parsedValues) {
      setResult(null);
      return;
    }

    setResult(calculateCommission(validation.parsedValues));
  };

  const handleClear = () => {
    setFields(EMPTY_FIELDS);
    setErrors({});
    setResult(null);
    setHasSubmitted(false);
  };

  const handleNewCalculation = () => {
    setFields(EMPTY_FIELDS);
    setErrors({});
    setResult(null);
    setHasSubmitted(false);
    window.requestAnimationFrame(() => {
      firstInputRef.current?.focus();
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171A3B] transition-colors duration-200 dark:bg-[#0F1115] dark:text-[#F3F4F6]">
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-10 sm:px-6 sm:pt-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
        >
          <a href="/" className="hover:text-[#171A3B] dark:hover:text-[#00C9A7]">
            F2apps
          </a>
          <span aria-hidden="true">›</span>
          <a
            href="/caixa-pratica/"
            className="hover:text-[#171A3B] dark:hover:text-[#00C9A7]"
          >
            CaixaPrática
          </a>
          <span aria-hidden="true">›</span>
          <span
            aria-current="page"
            className="font-semibold text-[#171A3B] dark:text-[#F3F4F6]"
          >
            CalculaComissão
          </span>
        </nav>

        {/* Main Screen Hero */}
        <header className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#059669] dark:border-emerald-500/35 dark:bg-emerald-500/12 dark:text-[#34D399]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ferramenta gratuita</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#171A3B] sm:text-4xl dark:text-[#F3F4F6]">
            CalculaComissão
          </h1>

          <p className="mt-2 text-lg font-semibold text-[#171A3B] sm:text-xl dark:text-[#E5E7EB]">
            Calcule comissões em segundos.
          </p>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Descubra quanto você ou sua equipe têm a receber em vendas e premiações.
          </p>
        </header>

        {/* Calculator & Results Stack */}
        <div className="space-y-6">
          <CommissionCalculatorCard
            fields={fields}
            errors={errors}
            onFieldChange={handleFieldChange}
            onCalculate={handleCalculate}
            onClear={handleClear}
            onNewCalculation={handleNewCalculation}
            firstInputRef={firstInputRef}
          />

          {result && <CommissionResultCard result={result} />}
        </div>

        {/* Local privacy badge */}
        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
          <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>100% local no seu navegador — nenhum dado sai do seu dispositivo</span>
        </p>

        {/* Concise Formula & FAQ Section for clarity + SEO */}
        <section
          aria-labelledby="how-it-works-heading"
          className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#181C26]"
        >
          <h2
            id="how-it-works-heading"
            className="text-lg font-bold text-[#171A3B] dark:text-[#F3F4F6]"
          >
            Como funciona o cálculo de comissão e premiação
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#11141C]">
              <h3 className="text-sm font-bold text-[#171A3B] dark:text-[#F3F4F6]">
                1. Comissão sobre vendas
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Multiplicamos o valor total das vendas pelo percentual de comissão e
                dividimos por 100. Exemplo: R$ 25.000,00 × 5% = R$ 1.250,00.
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#11141C]">
              <h3 className="text-sm font-bold text-[#171A3B] dark:text-[#F3F4F6]">
                2. Bônus por meta atingida
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Se o valor vendido for igual ou superior à meta definida, a premiação
                integral é somada ao total a receber. Caso contrário, o bônus permanece
                zerado.
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5 dark:border-white/10">
            <h3 className="text-sm font-bold text-[#171A3B] dark:text-[#F3F4F6]">
              Perguntas frequentes
            </h3>
            <dl className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <div>
                <dt className="font-semibold text-[#171A3B] dark:text-[#F3F4F6]">
                  Posso usar percentuais com vírgula ou casas decimais?
                </dt>
                <dd className="mt-0.5">
                  Sim. Basta digitar valores como 2,5 ou 7,75 no campo de percentual de
                  comissão.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171A3B] dark:text-[#F3F4F6]">
                  E se a comissão não tiver premiação por meta?
                </dt>
                <dd className="mt-0.5">
                  Informe 0 tanto na meta de vendas quanto na premiação para calcular
                  apenas o valor percentual sobre as vendas.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <CalculatorFooter onOpenTopic={setActiveModal} />

      <InfoModal topic={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
