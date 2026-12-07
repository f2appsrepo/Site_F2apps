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
}

export function CommissionCalculatorCard({
  fields,
  errors,
  onFieldChange,
  onCalculate,
  onClear,
  onNewCalculation,
  firstInputRef,
}: CommissionCalculatorCardProps) {
  return (
    <section
      aria-labelledby="calculator-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2
            id="calculator-heading"
            className="text-lg font-bold text-[#171A3B]"
          >
            Dados da venda e meta
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Preencha os 4 campos abaixo para calcular comissão e bônus.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Valores em Real (R$)
        </span>
      </div>

      <form onSubmit={onCalculate} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormattedInputField
            id="total-sales"
            label="Valor total das vendas"
            value={fields.totalSales}
            onChange={(val) => onFieldChange('totalSales', val)}
            placeholder="R$ 25.000,00"
            mode="currency"
            icon={DollarSign}
            error={errors.totalSales}
            inputRef={firstInputRef}
          />

          <FormattedInputField
            id="commission-percent"
            label="Percentual de comissão"
            value={fields.commissionPercent}
            onChange={(val) => onFieldChange('commissionPercent', val)}
            placeholder="5%"
            mode="percent"
            icon={Percent}
            error={errors.commissionPercent}
            helperText="Aceita decimais (ex: 4,5%)"
          />

          <FormattedInputField
            id="bonus-goal"
            label="Meta de vendas para ganhar bônus"
            value={fields.bonusGoal}
            onChange={(val) => onFieldChange('bonusGoal', val)}
            placeholder="R$ 20.000,00"
            mode="currency"
            icon={Target}
            error={errors.bonusGoal}
          />

          <FormattedInputField
            id="bonus-amount"
            label="Premiação por atingir a meta"
            value={fields.bonusAmount}
            onChange={(val) => onFieldChange('bonusAmount', val)}
            placeholder="R$ 300,00"
            mode="currency"
            icon={Award}
            error={errors.bonusAmount}
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#171A3B] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#10122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A3B] sm:w-auto whitespace-nowrap"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>Calcular comissão</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:flex-initial whitespace-nowrap"
            >
              <Eraser className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Limpar campos</span>
            </button>

            <button
              type="button"
              onClick={onNewCalculation}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:border-slate-300 hover:bg-slate-100 sm:flex-initial whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4 text-[#171A3B]" aria-hidden="true" />
              <span>Novo cálculo</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
