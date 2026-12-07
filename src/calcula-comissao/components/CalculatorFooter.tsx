import { CommissionDictionary } from '../i18n';
import { FooterModalTopic } from './InfoModal';

interface CalculatorFooterProps {
  onOpenTopic: (topic: FooterModalTopic) => void;
  dict: CommissionDictionary;
}

export function CalculatorFooter({
  onOpenTopic,
  dict,
}: CalculatorFooterProps) {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#161922]">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
          {dict.footer.copy}
        </p>

        <nav
          aria-label="Links institucionais"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          <button
            type="button"
            onClick={() => onOpenTopic('sobre')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline dark:hover:text-[#00C9A7]"
          >
            {dict.footer.about}
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('privacidade')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline dark:hover:text-[#00C9A7]"
          >
            {dict.footer.privacy}
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('termos')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline dark:hover:text-[#00C9A7]"
          >
            {dict.footer.terms}
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('contato')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline dark:hover:text-[#00C9A7]"
          >
            {dict.footer.contact}
          </button>
        </nav>
      </div>
    </footer>
  );
}
