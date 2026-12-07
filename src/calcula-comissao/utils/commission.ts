import { COMMISSION_DICTIONARIES, CommissionDictionary } from '../i18n';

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
 * Supports: "25000", "25.000,00", "R$ 25.000,00", "$25,000.00", "5,5%", "-100".
 */
export function parseBrazilianNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/US\$|R\$|\$|€/gi, '')
    .replace(/%/g, '')
    .replace(/\s+/g, '');

  if (!cleaned) return null;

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
    if (lastComma > lastDot) {
      normalized = unsigned.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = unsigned.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    const parts = unsigned.split(',');
    const lastPart = parts[parts.length - 1] ?? '';
    if (parts.length > 2) {
      // Multiple commas -> US thousand separators
      normalized = unsigned.replace(/,/g, '');
    } else if (lastPart.length === 3 && parts[0].length >= 1) {
      // Ambiguous "25,000": treat 3 trailing digits after single comma as thousands
      normalized = unsigned.replace(/,/g, '');
    } else {
      normalized = `${parts[0]}.${lastPart}`;
    }
  } else if (lastDot !== -1) {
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

export function formatBrlCurrency(
  value: number,
  intlLocale = 'pt-BR',
  currency = 'BRL',
): string {
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentDisplay(
  value: number,
  intlLocale = 'pt-BR',
): string {
  const formatted = new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  }).format(value);
  return `${formatted}%`;
}

export function formatEditableNumber(
  value: number,
  intlLocale = 'pt-BR',
): string {
  return new Intl.NumberFormat(intlLocale, {
    useGrouping: false,
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  }).format(value);
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function validateCommissionFields(
  raw: CommissionRawFields,
  dict: CommissionDictionary = COMMISSION_DICTIONARIES.pt,
): {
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
    errors.totalSales = dict.errors.salesRequired;
  } else if (Number.isNaN(sales)) {
    errors.totalSales = dict.errors.salesInvalid;
  } else if (sales < 0) {
    errors.totalSales = dict.errors.salesNegative;
  }

  if (percent === null) {
    errors.commissionPercent = dict.errors.percentRequired;
  } else if (Number.isNaN(percent)) {
    errors.commissionPercent = dict.errors.percentInvalid;
  } else if (percent < 0) {
    errors.commissionPercent = dict.errors.percentNegative;
  }

  if (goal === null) {
    errors.bonusGoal = dict.errors.goalRequired;
  } else if (Number.isNaN(goal)) {
    errors.bonusGoal = dict.errors.goalInvalid;
  } else if (goal < 0) {
    errors.bonusGoal = dict.errors.goalNegative;
  }

  if (bonus === null) {
    errors.bonusAmount = dict.errors.bonusRequired;
  } else if (Number.isNaN(bonus)) {
    errors.bonusAmount = dict.errors.bonusInvalid;
  } else if (bonus < 0) {
    errors.bonusAmount = dict.errors.bonusNegative;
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
  dict: CommissionDictionary = COMMISSION_DICTIONARIES.pt,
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
    statusMessage: goalMet
      ? dict.result.goalMetMsg
      : dict.result.goalMissedMsg,
    remainingToGoal,
  };
}
