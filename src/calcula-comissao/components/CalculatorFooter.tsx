import { FooterModalTopic } from './InfoModal';

interface CalculatorFooterProps {
  onOpenTopic: (topic: FooterModalTopic) => void;
}

export function CalculatorFooter({ onOpenTopic }: CalculatorFooterProps) {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs font-medium text-slate-600">
          CalculaComissão é uma ferramenta digital desenvolvida pela F2apps.
        </p>

        <nav
          aria-label="Links institucionais"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onOpenTopic('sobre')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline"
          >
            Sobre a F2apps
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('privacidade')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline"
          >
            Política de privacidade
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('termos')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline"
          >
            Termos de uso
          </button>
          <button
            type="button"
            onClick={() => onOpenTopic('contato')}
            className="cursor-pointer transition-colors hover:text-[#171A3B] hover:underline"
          >
            Contato
          </button>
        </nav>
      </div>
    </footer>
  );
}
