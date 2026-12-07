export interface CommissionInputValues {
  totalSales: number;
  commissionPercent: number;
  bonusGoal: number;
  bonusAmount: number;
}

export interface CommissionRawFields {
  totalSales: string;
  commissionPercent: string;
  bonusGoal: string;
  bonusAmount: string;
}

export type CommissionFieldKey = keyof CommissionRawFields;

export type CommissionFieldErrors = Partial<Record<CommissionFieldKey, string>>;

export interface CommissionResult {
  totalSales: number;
  commissionPercent: number;
  bonusGoal: number;
  bonusAmount: number;
  commissionValue: number;
  bonusEarned: number;
  totalReceivable: number;
  goalMet: boolean;
  statusMessage: string;
  remainingToGoal: number;
}

export const GOAL_MET_MESSAGE = 'Meta atingida! Bônus incluído.';
export const GOAL_MISSED_MESSAGE =
  'Meta não atingida. Você receberá apenas sua comissão.';

/**
 * Parses Brazilian/international numeric or currency strings cleanly.
 * Supports: "25000", "25.000,00", "R$ 25.000,00", "5,5%", "-100".
 */
export function parseBrazilianNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/R\$/gi, '')
    .replace(/%/g, '')
    .replace(/\s+/g, '');

  if (!cleaned) return null;

  // Reject anything containing invalid characters beyond digits, dots, commas, and leading minus
  if (!/^-?[\d.,]+$/.test(cleaned)) {
    return Number.NaN;
  }

  const isNegative = cleaned.startsWith('-');
  const unsigned = isNegative ? cleaned.slice(1) : cleaned;

  if (!unsigned || !/\d/.test(unsigned)) {
    return Number.NaN;
  }

  const lastComma = unsigned.lastIndexOf(',');
  const lastDot = unsigned.lastIndexOf('.');

  let normalized = unsigned;

  if (lastComma !== -1 && lastDot !== -1) {
    // Whichever separator appears last is the decimal separator
    if (lastComma > lastDot) {
      normalized = unsigned.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = unsigned.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    // Single or multiple commas: treat last comma as decimal separator
    const parts = unsigned.split(',');
    const decimalPart = parts.pop() ?? '';
    normalized = `${parts.join('')}.${decimalPart}`;
  } else if (lastDot !== -1) {
    // Dot without comma:
    // - Multiple dots (e.g. "1.250.000") -> thousand separators
    // - Single dot with exactly 3 digits after it (e.g. "25.000") -> thousand separator in pt-BR
    // - Single dot with 1-2 or !=3 digits (e.g. "5.5" or "300.50") -> decimal separator
    const dotCount = (unsigned.match(/\./g) || []).length;
    if (dotCount > 1) {
      normalized = unsigned.replace(/\./g, '');
    } else {
      const [intPart, fracPart] = unsigned.split('.');
      if (fracPart.length === 3 && intPart.length >= 1) {
        normalized = `${intPart}${fracPart}`;
      } else {
        normalized = `${intPart}.${fracPart}`;
      }
    }
  }

  const parsed = Number.parseFloat(isNegative ? `-${normalized}` : normalized);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export function formatBrlCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentDisplay(value: number): string {
  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  }).format(value);
  return `${formatted}%`;
}

export function formatEditableNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    useGrouping: false,
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  }).format(value);
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function validateCommissionFields(raw: CommissionRawFields): {
  isValid: boolean;
  errors: CommissionFieldErrors;
  parsedValues: CommissionInputValues | null;
} {
  const errors: CommissionFieldErrors = {};

  const sales = parseBrazilianNumber(raw.totalSales);
  const percent = parseBrazilianNumber(raw.commissionPercent);
  const goal = parseBrazilianNumber(raw.bonusGoal);
  const bonus = parseBrazilianNumber(raw.bonusAmount);

  if (sales === null) {
    errors.totalSales = 'Informe o valor total das vendas.';
  } else if (Number.isNaN(sales)) {
    errors.totalSales = 'Digite um valor numérico válido.';
  } else if (sales < 0) {
    errors.totalSales = 'O valor das vendas não pode ser negativo.';
  }

  if (percent === null) {
    errors.commissionPercent = 'Informe o percentual de comissão.';
  } else if (Number.isNaN(percent)) {
    errors.commissionPercent = 'Digite um percentual válido (ex: 5 ou 5,5).';
  } else if (percent < 0) {
    errors.commissionPercent = 'O percentual de comissão não pode ser negativo.';
  }

  if (goal === null) {
    errors.bonusGoal = 'Informe a meta de vendas (use 0 se não houver meta).';
  } else if (Number.isNaN(goal)) {
    errors.bonusGoal = 'Digite um valor numérico válido para a meta.';
  } else if (goal < 0) {
    errors.bonusGoal = 'A meta de vendas não pode ser negativa.';
  }

  if (bonus === null) {
    errors.bonusAmount =
      'Informe a premiação da meta (use 0 se não houver bônus).';
  } else if (Number.isNaN(bonus)) {
    errors.bonusAmount = 'Digite um valor numérico válido para a premiação.';
  } else if (bonus < 0) {
    errors.bonusAmount = 'O valor da premiação não pode ser negativo.';
  }

  const isValid = Object.keys(errors).length === 0;

  if (
    !isValid ||
    sales === null ||
    percent === null ||
    goal === null ||
    bonus === null
  ) {
    return { isValid: false, errors, parsedValues: null };
  }

  return {
    isValid: true,
    errors: {},
    parsedValues: {
      totalSales: sales,
      commissionPercent: percent,
      bonusGoal: goal,
      bonusAmount: bonus,
    },
  };
}

export function calculateCommission(
  input: CommissionInputValues,
): CommissionResult {
  const commissionValue = roundCurrency(
    (input.totalSales * input.commissionPercent) / 100,
  );
  const goalMet = input.totalSales >= input.bonusGoal;
  const bonusEarned = goalMet ? roundCurrency(input.bonusAmount) : 0;
  const totalReceivable = roundCurrency(commissionValue + bonusEarned);
  const remainingToGoal = goalMet
    ? 0
    : roundCurrency(input.bonusGoal - input.totalSales);

  return {
    totalSales: input.totalSales,
    commissionPercent: input.commissionPercent,
    bonusGoal: input.bonusGoal,
    bonusAmount: input.bonusAmount,
    commissionValue,
    bonusEarned,
    totalReceivable,
    goalMet,
    statusMessage: goalMet ? GOAL_MET_MESSAGE : GOAL_MISSED_MESSAGE,
    remainingToGoal,
  };
}
