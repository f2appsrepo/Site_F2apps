import { useEffect } from 'react';
import { ExternalLink, Mail, X } from 'lucide-react';

export type FooterModalTopic = 'sobre' | 'privacidade' | 'termos' | 'contato';

interface InfoModalProps {
  topic: FooterModalTopic | null;
  onClose: () => void;
}

export function InfoModal({ topic, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!topic) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const contentMap: Record<
    FooterModalTopic,
    { title: string; paragraphs: string[] }
  > = {
    sobre: {
      title: 'Sobre a F2apps',
      paragraphs: [
        'A F2apps desenvolve micro e macro soluções digitais focadas no dia a dia de profissionais, equipes comerciais e pequenas empresas.',
        'O CalculaComissão faz parte do hub CaixaPrática: ferramentas rápidas, gratuitas e acessíveis em qualquer dispositivo sem precisar instalar programas pesados.',
      ],
    },
    privacidade: {
      title: 'Política de privacidade',
      paragraphs: [
        'O CalculaComissão opera 100% localmente no navegador do seu dispositivo. Nenhum valor de venda, percentual, meta ou premiação é enviado para servidores externos.',
        'Não exigimos cadastro, login ou cookies de rastreamento comercial. Ao atualizar ou fechar a página, os números informados são descartados.',
      ],
    },
    termos: {
      title: 'Termos de uso',
      paragraphs: [
        'O CalculaComissão é uma ferramenta gratuita de apoio ao cálculo de comissões e bonificações comerciais com base nos parâmetros informados pelo usuário.',
        'Os resultados têm caráter informativo e não substituem acordos trabalhistas, políticas internas de remuneração ou validações contábeis oficiais.',
      ],
    },
    contato: {
      title: 'Contato F2apps',
      paragraphs: [
        'Tem sugestões de melhorias ou precisa de soluções sob medida para sua operação comercial ou equipe de vendas?',
        'Fale diretamente com a equipe da F2apps pelo e-mail abaixo ou conheça nossos outros produtos na página inicial.',
      ],
    },
  };

  const active = contentMap[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs dark:bg-black/70"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="footer-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/15 dark:bg-[#181C26]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-white/10">
          <h2
            id="footer-modal-title"
            className="text-lg font-bold text-[#171A3B] dark:text-[#F3F4F6]"
          >
            {active.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#171A3B] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {active.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
          {topic === 'contato' ? (
            <a
              href="mailto:contato.f2apps@gmail.com"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#171A3B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#10122B] dark:bg-[#00C9A7] dark:text-[#06211C] dark:hover:bg-[#00B395]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>contato.f2apps@gmail.com</span>
            </a>
          ) : (
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171A3B] hover:underline dark:text-[#00C9A7]"
            >
              <span>Visitar site da F2apps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
