import { useState } from 'react';
import { Check, CheckCircle2, Copy, Info } from 'lucide-react';
import {
  CommissionResult,
  formatBrlCurrency,
  formatPercentDisplay,
} from '../utils/commission';

interface CommissionResultCardProps {
  result: CommissionResult;
}

export function CommissionResultCard({ result }: CommissionResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const lines = [
      'Resumo — CalculaComissão (F2apps)',
      `Vendas totais: ${formatBrlCurrency(result.totalSales)}`,
      `Comissão (${formatPercentDisplay(result.commissionPercent)}): ${formatBrlCurrency(result.commissionValue)}`,
      `Meta de vendas: ${formatBrlCurrency(result.bonusGoal)}`,
      `Premiação recebida: ${formatBrlCurrency(result.bonusEarned)}`,
      `Situação da meta: ${result.statusMessage}`,
      `TOTAL A RECEBER: ${formatBrlCurrency(result.totalReceivable)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted context; fallback silently
    }
  };

  return (
    <section
      aria-live="polite"
      aria-labelledby="result-heading"
      className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            id="result-heading"
            className="text-xs font-bold tracking-wider text-slate-500 uppercase"
          >
            TOTAL A RECEBER
          </p>
          <p className="mt-1.5 font-mono text-4xl font-extrabold tracking-tight text-[#059669] tabular-nums sm:text-5xl">
            {formatBrlCurrency(result.totalReceivable)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 self-start rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 sm:self-end whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
              <span>Resumo copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Copiar resultado</span>
            </>
          )}
        </button>
      </div>

      {/* Situação da meta banner */}
      <div
        className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
          result.goalMet
            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
            : 'border-slate-200 bg-slate-50 text-slate-800'
        }`}
      >
        {result.goalMet ? (
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
            aria-hidden="true"
          />
        ) : (
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-slate-500"
            aria-hidden="true"
          />
        )}
        <div>
          <p className="text-sm font-semibold">{result.statusMessage}</p>
          {!result.goalMet && result.remainingToGoal > 0 && (
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
              Faltaram {formatBrlCurrency(result.remainingToGoal)} em vendas para
              alcançar a meta de {formatBrlCurrency(result.bonusGoal)}.
            </p>
          )}
        </div>
      </div>

      {/* Detalhamento */}
      <dl className="mt-5 grid grid-cols-1 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500">
            Comissão calculada
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold text-[#171A3B] tabular-nums">
            {formatBrlCurrency(result.commissionValue)}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {formatPercentDisplay(result.commissionPercent)} de{' '}
            {formatBrlCurrency(result.totalSales)}
          </dd>
        </div>

        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500">
            Premiação recebida
          </dt>
          <dd
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              result.bonusEarned > 0 ? 'text-[#059669]' : 'text-slate-600'
            }`}
          >
            {formatBrlCurrency(result.bonusEarned)}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500 tabular-nums">
            Meta: {formatBrlCurrency(result.bonusGoal)}
          </dd>
        </div>

        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500">
            Situação da meta
          </dt>
          <dd
            className={`mt-1 text-base font-bold ${
              result.goalMet ? 'text-[#059669]' : 'text-slate-700'
            }`}
          >
            {result.goalMet ? 'Meta atingida' : 'Meta não atingida'}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500">
            {result.goalMet ? 'Bônus somado ao total' : 'Apenas comissão aplicada'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
