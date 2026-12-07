import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileText,
  Globe,
  MessageSquare,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { InView } from './motion-primitives/in-view';
import { SpotlightCard } from './motion-primitives/spotlight';
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from './motion-primitives/morphing-dialog';

const PSAI_FEATURES = [
  'Automatizar confirmações de consulta',
  'Gerenciar agendamentos automaticamente',
  'Acompanhar sessões realizadas e faltas',
  'Controlar ganhos e informações financeiras',
  'Organizar pacientes de forma prática e segura',
];

const CAIXAPRATICA_TOOLS = [
  {
    icon: FileText,
    label: 'Orçamentos rápidos',
    detail: 'Estruture propostas claras em segundos.',
  },
  {
    icon: Calculator,
    label: 'Cálculos do dia a dia',
    detail: 'Precificação, margens e valores sem planilhas complexas.',
  },
  {
    icon: MessageSquare,
    label: 'Textos para WhatsApp',
    detail: 'Mensagens prontas para atendimento, cobrança e retorno.',
  },
];

export function ProductsSection() {
  const [psaiEmail, setPsaiEmail] = useState('');
  const [psaiSent, setPsaiSent] = useState(false);
  const [psaiError, setPsaiError] = useState('');

  const [caixaEmail, setCaixaEmail] = useState('');
  const [caixaSent, setCaixaSent] = useState(false);
  const [caixaError, setCaixaError] = useState('');

  const [miniBioEmail, setMiniBioEmail] = useState('');
  const [miniBioSent, setMiniBioSent] = useState(false);
  const [miniBioError, setMiniBioError] = useState('');

  const handleInterestSubmit = (
    e: React.FormEvent,
    email: string,
    setError: (msg: string) => void,
    setSent: (val: boolean) => void,
  ) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Informe um e-mail válido para receber mais informações.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section
      id="produtos"
      className="relative overflow-hidden bg-[#171A3B] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <InView className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#7FC6A4]">
            Produtos
          </p>
          <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tecnologia aplicada à prática profissional
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#CBD2E1]">
            Conheça as soluções desenvolvidas pela F2 APPS para simplificar rotinas reais
            diretamente no ambiente em que você já trabalha.
          </p>
        </InView>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* PS.AÍ - Flagship Product Card (12 cols split) */}
          <InView className="lg:col-span-12">
            <SpotlightCard
              spotlightColor="rgba(127, 198, 164, 0.16)"
              borderGlowColor="rgba(127, 198, 164, 0.7)"
              className="rounded-2xl border border-white/15 bg-[#10122B] p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-[#F4DC4C]" aria-hidden="true" />
                    <p className="text-xs font-medium text-[#7FC6A4]">
                      IA para Psicólogos · Integrada ao WhatsApp
                    </p>
                  </div>

                  <h3 className="mt-3 font-[Poppins] text-3xl font-bold text-white">
                    PS.AÍ
                  </h3>

                  <p className="mt-4 text-base leading-[1.7] text-[#E5E8F0]">
                    O PSAÍ é uma inteligência artificial para psicólogos integrada ao
                    WhatsApp, desenvolvida para organizar atendimentos e rotina clínica.
                  </p>

                  <p className="mt-4 text-sm leading-[1.7] text-[#CBD2E1]">
                    Tudo isso em um único ambiente, direto no WhatsApp, trazendo mais
                    produtividade, organização e eficiência para psicólogos que desejam
                    otimizar seu atendimento.
                  </p>

                  <div className="mt-7">
                    <MorphingDialog>
                      <MorphingDialogTrigger className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#7FC6A4] px-6 py-3 text-sm font-semibold text-[#171A3B] transition-colors duration-150 hover:bg-[#6AB591] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        <span>Conheça o PSAÍ</span>
                        <ArrowRight className="h-4 w-4" />
                      </MorphingDialogTrigger>

                      <MorphingDialogContainer>
                        <MorphingDialogContent className="rounded-2xl border border-white/15 bg-[#171A3B] p-6 text-white shadow-2xl sm:p-8">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <MorphingDialogSubtitle className="text-xs font-medium text-[#7FC6A4]">
                                IA para Psicólogos · WhatsApp
                              </MorphingDialogSubtitle>
                              <MorphingDialogTitle className="mt-1 font-[Poppins] text-2xl font-bold text-white sm:text-3xl">
                                PS.AÍ — Gestão Clínica pelo WhatsApp
                              </MorphingDialogTitle>
                            </div>
                            <MorphingDialogClose className="text-white" />
                          </div>

                          <MorphingDialogDescription className="mt-5 space-y-5">
                            <p className="text-base leading-[1.7] text-[#CBD2E1]">
                              Desenvolvido para psicólogos que desejam centralizar a
                              rotina clínica sem sair do WhatsApp, o PSAÍ combina
                              automação de mensagens, controle de agenda e visibilidade
                              financeira.
                            </p>

                            <div className="rounded-xl border border-white/10 bg-[#10122B] p-5">
                              <h4 className="font-[Poppins] text-sm font-semibold text-white">
                                O que o PSAÍ automatiza na sua rotina
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {PSAI_FEATURES.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2.5 text-sm text-[#E5E8F0]"
                                  >
                                    <CheckCircle2
                                      className="h-4 w-4 shrink-0 text-[#7FC6A4]"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {psaiSent ? (
                              <div className="rounded-xl border border-[#7FC6A4]/40 bg-[#7FC6A4]/15 p-4 text-sm text-white">
                                Solicitação registrada para <strong>{psaiEmail}</strong>.
                                Nossa equipe entrará em contato com os detalhes de acesso
                                ao PSAÍ.
                              </div>
                            ) : (
                              <form
                                onSubmit={(e) =>
                                  handleInterestSubmit(
                                    e,
                                    psaiEmail,
                                    setPsaiError,
                                    setPsaiSent,
                                  )
                                }
                                className="space-y-3 border-t border-white/10 pt-5"
                                noValidate
                              >
                                <label
                                  htmlFor="psai-email"
                                  className="block text-sm font-medium text-white"
                                >
                                  Receber apresentação do PSAÍ por e-mail
                                </label>
                                <div className="flex flex-col gap-3 sm:flex-row">
                                  <input
                                    id="psai-email"
                                    type="email"
                                    value={psaiEmail}
                                    onChange={(e) => setPsaiEmail(e.target.value)}
                                    placeholder="seuemail@consultorio.com.br"
                                    className="min-h-[44px] flex-1 rounded-lg border border-white/20 bg-[#10122B] px-4 text-sm text-white placeholder:text-[#7E869D] focus:border-[#7FC6A4] focus:outline-none"
                                  />
                                  <button
                                    type="submit"
                                    className="min-h-[44px] cursor-pointer rounded-lg bg-[#7FC6A4] px-5 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#6AB591] whitespace-nowrap shrink-0"
                                  >
                                    Solicitar apresentação
                                  </button>
                                </div>
                                {psaiError && (
                                  <p className="text-xs text-[#F4DC4C]" role="alert">
                                    {psaiError}
                                  </p>
                                )}
                              </form>
                            )}
                          </MorphingDialogDescription>
                        </MorphingDialogContent>
                      </MorphingDialogContainer>
                    </MorphingDialog>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171A3B]/80 p-6 lg:col-span-5">
                  <p className="font-[Poppins] text-sm font-semibold text-white">
                    Com o PSAÍ, é possível:
                  </p>
                  <ul className="mt-4 space-y-3">
                    {PSAI_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD2E1]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#7FC6A4]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </InView>

          {/* CaixaPrática - In Development Utility Hub (6 cols) */}
          <InView
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              spotlightColor="rgba(127, 198, 164, 0.14)"
              borderGlowColor="rgba(127, 198, 164, 0.65)"
              className="h-full rounded-2xl border border-white/15 bg-[#10122B] p-7 sm:p-9"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#7FC6A4]">
                      PWA Offline-First · Hub de Micro-soluções
                    </p>
                    <Wrench className="h-5 w-5 text-[#7FC6A4]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 font-[Poppins] text-3xl font-bold text-white">
                    CaixaPrática
                  </h3>

                  <p className="mt-2 font-[Poppins] text-sm font-medium text-[#F4DC4C]">
                    Caixa de ferramentas práticas para o seu negócio
                  </p>

                  <p className="mt-4 text-base leading-[1.7] text-[#CBD2E1]">
                    Hub de 10 micro-apps rápidos (comissão de vendas, orçamento em PDF,
                    times aleatórios, IMC, rateio, humor, última vez, porcentagem, juros e
                    idade) rodando 100% no navegador e funcionando offline.
                  </p>

                  {/* Modern utility mini-grid */}
                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                    {CAIXAPRATICA_TOOLS.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <div
                          key={tool.label}
                          className="rounded-xl border border-white/10 bg-[#171A3B]/70 p-3.5"
                        >
                          <ToolIcon
                            className="h-4 w-4 text-[#7FC6A4]"
                            aria-hidden="true"
                          />
                          <p className="mt-2 font-[Poppins] text-xs font-semibold text-white">
                            {tool.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A8B0C4]">
                            {tool.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-xs leading-relaxed text-[#A8B0C4]">
                    Para freelancers, autônomos, pequenas empresas e profissionais
                    liberais (psicólogos, designers e prestadores de serviço).
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <a
                    href="/caixa-pratica/"
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#7FC6A4] px-5 py-3 text-sm font-semibold text-[#171A3B] transition-colors duration-150 hover:bg-[#6AB591] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Abrir CaixaPrática</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <MorphingDialog>
                    <MorphingDialogTrigger className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-transparent px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#7FC6A4] hover:text-[#7FC6A4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6A4]">
                      <span>Detalhes</span>
                    </MorphingDialogTrigger>

                    <MorphingDialogContainer>
                      <MorphingDialogContent className="rounded-2xl border border-white/15 bg-[#171A3B] p-6 text-white shadow-2xl sm:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <MorphingDialogSubtitle className="text-xs font-medium text-[#7FC6A4]">
                              PWA Offline-First · Armazenamento Local
                            </MorphingDialogSubtitle>
                            <MorphingDialogTitle className="mt-1 font-[Poppins] text-2xl font-bold text-white sm:text-3xl">
                              CaixaPrática
                            </MorphingDialogTitle>
                          </div>
                          <MorphingDialogClose className="text-white" />
                        </div>

                        <MorphingDialogDescription className="mt-5 space-y-5">
                          <p className="font-[Poppins] text-sm font-semibold text-[#F4DC4C]">
                            Caixa de ferramentas práticas para o seu negócio
                          </p>
                          <p className="text-base leading-[1.7] text-[#CBD2E1]">
                            Inclui CalculaComissão, Gerador de orçamento em PDF, Gerador de
                            times aleatório, Calculadora de IMC, Rateio, Termômetro de
                            humor, Última vez, Porcentagem, Juros e Idade — 100% no seu
                            navegador e offline.
                          </p>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {CAIXAPRATICA_TOOLS.map((tool) => {
                              const ToolIcon = tool.icon;
                              return (
                                <div
                                  key={tool.label}
                                  className="rounded-xl border border-white/10 bg-[#10122B] p-4"
                                >
                                  <ToolIcon
                                    className="h-4 w-4 text-[#7FC6A4]"
                                    aria-hidden="true"
                                  />
                                  <p className="mt-2 font-[Poppins] text-xs font-semibold text-white">
                                    {tool.label}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#CBD2E1]">
                                    {tool.detail}
                                  </p>
                                </div>
                              );
                            })}
                          </div>

                          <div className="pt-2">
                            <a
                              href="/caixa-pratica/"
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7FC6A4] px-5 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#6AB591]"
                            >
                              <span>Acessar hub CaixaPrática</span>
                              <ArrowRight className="h-4 w-4" />
                            </a>
                          </div>

                          {caixaSent ? (
                            <div className="rounded-xl border border-[#7FC6A4]/40 bg-[#7FC6A4]/15 p-4 text-sm text-white">
                              E-mail <strong>{caixaEmail}</strong> cadastrado. Avisaremos
                              quando o hub CaixaPrática entrar no ar.
                            </div>
                          ) : (
                            <form
                              onSubmit={(e) =>
                                handleInterestSubmit(
                                  e,
                                  caixaEmail,
                                  setCaixaError,
                                  setCaixaSent,
                                )
                              }
                              className="space-y-3 border-t border-white/10 pt-5"
                              noValidate
                            >
                              <label
                                htmlFor="caixa-email"
                                className="block text-sm font-medium text-white"
                              >
                                Receber aviso de lançamento do CaixaPrática
                              </label>
                              <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                  id="caixa-email"
                                  type="email"
                                  value={caixaEmail}
                                  onChange={(e) => setCaixaEmail(e.target.value)}
                                  placeholder="seuemail@negocio.com.br"
                                  className="min-h-[44px] flex-1 rounded-lg border border-white/20 bg-[#10122B] px-4 text-sm text-white placeholder:text-[#7E869D] focus:border-[#7FC6A4] focus:outline-none"
                                />
                                <button
                                  type="submit"
                                  className="min-h-[44px] cursor-pointer rounded-lg bg-[#7FC6A4] px-5 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#6AB591] whitespace-nowrap shrink-0"
                                >
                                  Entrar na lista
                                </button>
                              </div>
                              {caixaError && (
                                <p className="text-xs text-[#F4DC4C]" role="alert">
                                  {caixaError}
                                </p>
                              )}
                            </form>
                          )}
                        </MorphingDialogDescription>
                      </MorphingDialogContent>
                    </MorphingDialogContainer>
                  </MorphingDialog>
                </div>
              </div>
            </SpotlightCard>
          </InView>

          {/* Mini.Bio - In Construction Product Card (6 cols) */}
          <InView
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              spotlightColor="rgba(244, 220, 76, 0.14)"
              borderGlowColor="rgba(244, 220, 76, 0.65)"
              className="h-full rounded-2xl border border-white/15 bg-[#10122B] p-7 sm:p-9"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#F4DC4C]">
                      Em construção · Presença Digital
                    </p>
                    <Globe className="h-5 w-5 text-[#7E869D]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 font-[Poppins] text-3xl font-bold text-white">
                    Mini.Bio
                  </h3>

                  <p className="mt-4 text-base leading-[1.7] text-[#CBD2E1]">
                    Produto em construção voltado para organização de informações e
                    presença digital de profissionais, com foco em praticidade,
                    acessibilidade e integração com ferramentas digitais.
                  </p>

                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-[#CBD2E1]">
                    <p>· Centralização de links, serviços e contatos</p>
                    <p>· Conexão direta com fluxos de atendimento no WhatsApp</p>
                    <p>· Estrutura leve e objetiva para profissionais autônomos</p>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <MorphingDialog>
                    <MorphingDialogTrigger className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#F4DC4C] hover:text-[#F4DC4C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4DC4C]">
                      <span>Saiba mais sobre o Mini.Bio</span>
                      <ArrowRight className="h-4 w-4" />
                    </MorphingDialogTrigger>

                    <MorphingDialogContainer>
                      <MorphingDialogContent className="rounded-2xl border border-white/15 bg-[#171A3B] p-6 text-white shadow-2xl sm:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <MorphingDialogSubtitle className="text-xs font-medium text-[#F4DC4C]">
                              Em construção · Presença Digital
                            </MorphingDialogSubtitle>
                            <MorphingDialogTitle className="mt-1 font-[Poppins] text-2xl font-bold text-white sm:text-3xl">
                              Mini.Bio
                            </MorphingDialogTitle>
                          </div>
                          <MorphingDialogClose className="text-white" />
                        </div>

                        <MorphingDialogDescription className="mt-5 space-y-5">
                          <p className="text-base leading-[1.7] text-[#CBD2E1]">
                            O Mini.Bio está sendo desenvolvido para oferecer a
                            profissionais e empresas uma página de presença digital
                            objetiva, organizada e integrada diretamente às ferramentas de
                            rotina da F2 APPS.
                          </p>

                          {miniBioSent ? (
                            <div className="rounded-xl border border-[#7FC6A4]/40 bg-[#7FC6A4]/15 p-4 text-sm text-white">
                              E-mail <strong>{miniBioEmail}</strong> cadastrado. Avisaremos
                              assim que o Mini.Bio estiver disponível.
                            </div>
                          ) : (
                            <form
                              onSubmit={(e) =>
                                handleInterestSubmit(
                                  e,
                                  miniBioEmail,
                                  setMiniBioError,
                                  setMiniBioSent,
                                )
                              }
                              className="space-y-3 border-t border-white/10 pt-5"
                              noValidate
                            >
                              <label
                                htmlFor="minibio-email"
                                className="block text-sm font-medium text-white"
                              >
                                Avise-me quando o Mini.Bio for lançado
                              </label>
                              <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                  id="minibio-email"
                                  type="email"
                                  value={miniBioEmail}
                                  onChange={(e) => setMiniBioEmail(e.target.value)}
                                  placeholder="seuemail@exemplo.com"
                                  className="min-h-[44px] flex-1 rounded-lg border border-white/20 bg-[#10122B] px-4 text-sm text-white placeholder:text-[#7E869D] focus:border-[#F4DC4C] focus:outline-none"
                                />
                                <button
                                  type="submit"
                                  className="min-h-[44px] cursor-pointer rounded-lg bg-[#F4DC4C] px-5 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#e8ce35] whitespace-nowrap shrink-0"
                                >
                                  Entrar na lista
                                </button>
                              </div>
                              {miniBioError && (
                                <p className="text-xs text-[#F4DC4C]" role="alert">
                                  {miniBioError}
                                </p>
                              )}
                            </form>
                          )}
                        </MorphingDialogDescription>
                      </MorphingDialogContent>
                    </MorphingDialogContainer>
                  </MorphingDialog>
                </div>
              </div>
            </SpotlightCard>
          </InView>
        </div>
      </div>
    </section>
  );
}
