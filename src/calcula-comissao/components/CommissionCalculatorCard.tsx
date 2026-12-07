import React from 'react';
import {
  Award,
  Calculator,
  DollarSign,
  Eraser,
  Percent,
  RotateCcw,
  Target,
} from 'lucide-react';
import { CommissionDictionary } from '../i18n';
import {
  CommissionFieldErrors,
  CommissionFieldKey,
  CommissionRawFields,
} from '../utils/commission';
import { FormattedInputField } from './FormattedInputField';

interface CommissionCalculatorCardProps {
  fields: CommissionRawFields;
  errors: CommissionFieldErrors;
  onFieldChange: (field: CommissionFieldKey, value: string) => void;
  onCalculate: (e: React.FormEvent) => void;
  onClear: () => void;
  onNewCalculation: () => void;
  firstInputRef: React.RefObject<HTMLInputElement | null>;
  dict: CommissionDictionary;
}

export function CommissionCalculatorCard({
  fields,
  errors,
  onFieldChange,
  onCalculate,
  onClear,
  onNewCalculation,
  firstInputRef,
  dict,
}: CommissionCalculatorCardProps) {
  return (
    <section
      aria-labelledby="calculator-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#181C26]"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-white/10">
        <div>
          <h2
            id="calculator-heading"
            className="text-lg font-bold text-[#171A3B] dark:text-[#F3F4F6]"
          >
            {dict.form.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {dict.form.subheading}
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {dict.currencyUnitHint}
        </span>
      </div>

      <form onSubmit={onCalculate} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormattedInputField
            id="total-sales"
            label={dict.form.totalSalesLabel}
            value={fields.totalSales}
            onChange={(val) => onFieldChange('totalSales', val)}
            placeholder={dict.form.totalSalesPlaceholder}
            mode="currency"
            icon={DollarSign}
            intlLocale={dict.intlLocale}
            currencyCode={dict.currencyCode}
            error={errors.totalSales}
            inputRef={firstInputRef}
          />

          <FormattedInputField
            id="commission-percent"
            label={dict.form.percentLabel}
            value={fields.commissionPercent}
            onChange={(val) => onFieldChange('commissionPercent', val)}
            placeholder={dict.form.percentPlaceholder}
            mode="percent"
            icon={Percent}
            intlLocale={dict.intlLocale}
            currencyCode={dict.currencyCode}
            error={errors.commissionPercent}
            helperText={dict.form.percentHelper}
          />

          <FormattedInputField
            id="bonus-goal"
            label={dict.form.goalLabel}
            value={fields.bonusGoal}
            onChange={(val) => onFieldChange('bonusGoal', val)}
            placeholder={dict.form.goalPlaceholder}
            mode="currency"
            icon={Target}
            intlLocale={dict.intlLocale}
            currencyCode={dict.currencyCode}
            error={errors.bonusGoal}
          />

          <FormattedInputField
            id="bonus-amount"
            label={dict.form.bonusLabel}
            value={fields.bonusAmount}
            onChange={(val) => onFieldChange('bonusAmount', val)}
            placeholder={dict.form.bonusPlaceholder}
            mode="currency"
            icon={Award}
            intlLocale={dict.intlLocale}
            currencyCode={dict.currencyCode}
            error={errors.bonusAmount}
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#171A3B] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#10122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A3B] dark:bg-[#00C9A7] dark:text-[#06211C] dark:hover:bg-[#00B395] dark:focus-visible:outline-[#00C9A7] sm:w-auto whitespace-nowrap"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>{dict.form.calculateBtn}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:border-[#00C9A7] dark:hover:bg-white/5 sm:flex-initial whitespace-nowrap"
            >
              <Eraser
                className="h-4 w-4 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
              <span>{dict.form.clearBtn}</span>
            </button>

            <button
              type="button"
              onClick={onNewCalculation}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:bg-[#11141C] dark:text-[#F3F4F6] dark:hover:border-[#00C9A7] dark:hover:bg-[#1F2431] sm:flex-initial whitespace-nowrap"
            >
              <RotateCcw
                className="h-4 w-4 text-[#171A3B] dark:text-[#00C9A7]"
                aria-hidden="true"
              />
              <span>{dict.form.newCalcBtn}</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
