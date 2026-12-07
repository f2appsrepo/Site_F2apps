import { useState } from 'react';
import { Check, CheckCircle2, Copy, Info, MessageCircle } from 'lucide-react';
import { CommissionDictionary } from '../i18n';
import {
  CommissionResult,
  formatBrlCurrency,
  formatPercentDisplay,
} from '../utils/commission';

interface CommissionResultCardProps {
  result: CommissionResult;
  dict: CommissionDictionary;
}

export function CommissionResultCard({
  result,
  dict,
}: CommissionResultCardProps) {
  const [copied, setCopied] = useState(false);

  const fmtCurrency = (val: number) =>
    formatBrlCurrency(val, dict.intlLocale, dict.currencyCode);
  const fmtPercent = (val: number) =>
    formatPercentDisplay(val, dict.intlLocale);

  const buildSummaryText = () =>
    [
      dict.result.summaryTitle,
      `${dict.result.summarySales}: ${fmtCurrency(result.totalSales)}`,
      `${dict.result.summaryCommission} (${fmtPercent(result.commissionPercent)}): ${fmtCurrency(result.commissionValue)}`,
      `${dict.result.summaryGoal}: ${fmtCurrency(result.bonusGoal)}`,
      `${dict.result.summaryBonus}: ${fmtCurrency(result.bonusEarned)}`,
      `${dict.result.summaryStatus}: ${result.statusMessage}`,
      `${dict.result.summaryTotal}: ${fmtCurrency(result.totalReceivable)}`,
    ].join('\n');

  const toolUrl =
    dict.locale === 'en'
      ? 'https://f2apps.com/en/caixa-pratica/calcula-comissao'
      : dict.locale === 'es'
        ? 'https://f2apps.com/es/caixa-pratica/calcula-comissao'
        : 'https://f2apps.com/caixa-pratica/calcula-comissao';

  const waHref = `https://wa.me/?text=${encodeURIComponent(
    `${buildSummaryText()}\n\n${toolUrl}`,
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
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
      className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 dark:border-emerald-500/35 dark:bg-[#181C26]"
    >
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-white/10">
        <div>
          <p
            id="result-heading"
            className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
          >
            {dict.result.heading}
          </p>
          <p className="mt-1.5 font-mono text-4xl font-extrabold tracking-tight text-[#059669] tabular-nums sm:text-5xl dark:text-[#34D399]">
            {fmtCurrency(result.totalReceivable)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#11141C] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]"
                  aria-hidden="true"
                />
                <span>{dict.result.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
                  aria-hidden="true"
                />
                <span>{dict.result.copyBtn}</span>
              </>
            )}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#0D7A6D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A6358] dark:bg-[#00C9A7] dark:text-[#0B1220] dark:hover:bg-[#1FDDBE] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.result.whatsappBtn}</span>
          </a>
        </div>
      </div>

      {/* Goal banner */}
      <div
        className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
          result.goalMet
            ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-500/12 dark:text-emerald-200'
            : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-white/10 dark:bg-[#11141C] dark:text-slate-200'
        }`}
      >
        {result.goalMet ? (
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#059669] dark:text-[#34D399]"
            aria-hidden="true"
          />
        ) : (
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
            aria-hidden="true"
          />
        )}
        <div>
          <p className="text-sm font-semibold">{result.statusMessage}</p>
          {!result.goalMet && result.remainingToGoal > 0 && (
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {dict.result.missingPrefix}{' '}
              {fmtCurrency(result.remainingToGoal)} {dict.result.missingSuffix}{' '}
              {fmtCurrency(result.bonusGoal)}.
            </p>
          )}
        </div>
      </div>

      {/* Breakdown */}
      <dl className="mt-5 grid grid-cols-1 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/10 dark:border-white/10 dark:bg-[#11141C]">
        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {dict.result.commissionLabel}
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold text-[#171A3B] tabular-nums dark:text-[#F3F4F6]">
            {fmtCurrency(result.commissionValue)}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {fmtPercent(result.commissionPercent)} {dict.result.ofWord}{' '}
            {fmtCurrency(result.totalSales)}
          </dd>
        </div>

        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {dict.result.bonusLabel}
          </dt>
          <dd
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              result.bonusEarned > 0
                ? 'text-[#059669] dark:text-[#34D399]'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {fmtCurrency(result.bonusEarned)}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {dict.result.goalWord}: {fmtCurrency(result.bonusGoal)}
          </dd>
        </div>

        <div className="p-4">
          <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {dict.result.goalStatusLabel}
          </dt>
          <dd
            className={`mt-1 text-base font-bold ${
              result.goalMet
                ? 'text-[#059669] dark:text-[#34D399]'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {result.goalMet ? dict.result.goalHitShort : dict.result.goalMissShort}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {result.goalMet ? dict.result.goalHitHint : dict.result.goalMissHint}
          </dd>
        </div>
      </dl>
    </section>
  );
}
