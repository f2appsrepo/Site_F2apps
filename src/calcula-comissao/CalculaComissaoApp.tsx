import React, { useRef, useState } from 'react';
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

const EMPTY_FIELDS: CommissionRawFields = {
  totalSales: '',
  commissionPercent: '',
  bonusGoal: '',
  bonusAmount: '',
};

export function CalculaComissaoApp() {
  const [fields, setFields] = useState<CommissionRawFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<CommissionFieldErrors>({});
  const [result, setResult] = useState<CommissionResult | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [activeModal, setActiveModal] = useState<FooterModalTopic | null>(null);

  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const handleFieldChange = (field: CommissionFieldKey, value: string) => {
    const nextFields = { ...fields, [field]: value };
    setFields(nextFields);

    // Immediate feedback if a negative value is typed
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
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171A3B]">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-10 sm:px-6 sm:pt-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <a href="/" className="hover:text-[#171A3B]">
            F2apps
          </a>
          <span aria-hidden="true">›</span>
          <a href="/caixa-pratica/" className="hover:text-[#171A3B]">
            CaixaPrática
          </a>
          <span aria-hidden="true">›</span>
          <span aria-current="page" className="font-semibold text-[#171A3B]">
            CalculaComissão
          </span>
        </nav>

        {/* Main Screen Hero */}
        <header className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#059669]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ferramenta gratuita</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#171A3B] sm:text-4xl">
            CalculaComissão
          </h1>

          <p className="mt-2 text-lg font-semibold text-[#171A3B] sm:text-xl">
            Calcule comissões em segundos.
          </p>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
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
        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-slate-500">
          <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>100% local no seu navegador — nenhum dado sai do seu dispositivo</span>
        </p>

        {/* Concise Formula & FAQ Section for clarity + SEO */}
        <section
          aria-labelledby="how-it-works-heading"
          className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2
            id="how-it-works-heading"
            className="text-lg font-bold text-[#171A3B]"
          >
            Como funciona o cálculo de comissão e premiação
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-[#171A3B]">
                1. Comissão sobre vendas
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Multiplicamos o valor total das vendas pelo percentual de comissão e
                dividimos por 100. Exemplo: R$ 25.000,00 × 5% = R$ 1.250,00.
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-[#171A3B]">
                2. Bônus por meta atingida
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Se o valor vendido for igual ou superior à meta definida, a premiação
                integral é somada ao total a receber. Caso contrário, o bônus permanece
                zerado.
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h3 className="text-sm font-bold text-[#171A3B]">
              Perguntas frequentes
            </h3>
            <dl className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600">
              <div>
                <dt className="font-semibold text-[#171A3B]">
                  Posso usar percentuais com vírgula ou casas decimais?
                </dt>
                <dd className="mt-0.5">
                  Sim. Basta digitar valores como 2,5 ou 7,75 no campo de percentual de
                  comissão.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171A3B]">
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
