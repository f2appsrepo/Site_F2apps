import React, { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  formatBrlCurrency,
  formatEditableNumber,
  formatPercentDisplay,
  parseBrazilianNumber,
} from '../utils/commission';

interface FormattedInputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  mode: 'currency' | 'percent';
  icon: LucideIcon;
  error?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  helperText?: string;
}

export function FormattedInputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  mode,
  icon: Icon,
  error,
  inputRef,
  helperText,
}: FormattedInputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    const parsed = parseBrazilianNumber(value);
    if (parsed !== null && !Number.isNaN(parsed) && parsed >= 0) {
      onChange(formatEditableNumber(parsed));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    const parsed = parseBrazilianNumber(value);
    if (parsed !== null && !Number.isNaN(parsed) && parsed >= 0) {
      onChange(
        mode === 'currency'
          ? formatBrlCurrency(parsed)
          : formatPercentDisplay(parsed),
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow digits, comma, dot, minus (to catch negative input validation clearly), spaces, R$, %
    const sanitized = e.target.value.replace(/[^0-9.,\-R$\s%]/gi, '');
    onChange(sanitized);
  };

  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-sm font-semibold text-[#171A3B]"
      >
        <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
        <span>{label}</span>
      </label>

      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={`min-h-[48px] w-full rounded-xl border bg-white px-4 py-3 font-mono text-base font-medium text-[#171A3B] tabular-nums transition-colors placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:outline-none ${
            mode === 'percent' && isFocused ? 'pr-12' : 'pr-4'
          } ${
            error
              ? 'border-red-500 bg-red-50/30 focus:border-red-600 focus:ring-2 focus:ring-red-100'
              : 'border-slate-200 hover:border-slate-300 focus:border-[#171A3B] focus:ring-2 focus:ring-[#171A3B]/10'
          }`}
        />

        {mode === 'percent' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-semibold text-slate-400"
          >
            %
          </span>
        )}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-slate-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
