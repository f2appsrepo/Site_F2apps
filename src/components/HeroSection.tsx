import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCheck,
  MessageSquareText,
  TrendingUp,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { TextEffect } from './motion-primitives/text-effect';
import { AnimatedBackground } from './motion-primitives/animated-background';
import { SpotlightCard } from './motion-primitives/spotlight';
import { BrandGeometricFrames } from './BrandGeometricFrames';
import { TechInteractiveBackground } from './TechInteractiveBackground';

interface WorkflowScenario {
  id: string;
  label: string;
  title: string;
  incoming: string;
  outgoing: string;
  summaryTitle: string;
  summaryDetail: string;
  time: string;
}

const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'agendamentos',
    label: 'Agendamentos',
    title: 'Organização automática de horários',
    incoming: 'Olá, gostaria de remarcar meu horário de quinta para sexta às 15h.',
    outgoing:
      'Horário atualizado para sexta-feira, 15h00. Agenda sincronizada e registro salvo no controle de atendimentos.',
    summaryTitle: 'Compromisso confirmado',
    summaryDetail: 'Sexta-feira · 15:00 · Lembrete automático ativo',
    time: '09:42',
  },
  {
    id: 'confirmacoes',
    label: 'Confirmações',
    title: 'Redução de faltas e esquecimentos',
    incoming: 'Confirmado! Estarei presente na sessão de amanhã às 10h.',
    outgoing:
      'Presença confirmada com sucesso. Seu atendimento de amanhã às 10h00 está garantido no painel diário.',
    summaryTitle: 'Taxa de comparecimento',
    summaryDetail: 'Confirmação automática enviada 24h antes',
    time: '14:15',
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    title: 'Clareza sobre atendimentos e ganhos',
    incoming: 'Resumo semanal dos meus atendimentos e faturamento.',
    outgoing:
      'Nesta semana foram 24 atendimentos realizados, 2 faltas registradas e receita consolidada de R$ 4.320,00.',
    summaryTitle: 'Desempenho do período',
    summaryDetail: '24 atendimentos · Controle financeiro em dia',
    time: '18:05',
  },
];

export function HeroSection() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('agendamentos');
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Normalized pointer tracking for geometric parallax layers
  const pointerNormX = useMotionValue(0);
  const pointerNormY = useMotionValue(0);
  const smoothX = useSpring(pointerNormX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerNormY, { stiffness: 120, damping: 24, mass: 0.6 });

  const frameTopLeftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const frameTopLeftY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const frameBottomRightX = useTransform(smoothX, [-1, 1], [22, -22]);
  const frameBottomRightY = useTransform(smoothY, [-1, 1], [22, -22]);
  const frameRotate = useTransform(smoothX, [-1, 1], [-5, 5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerNormX.set(nx);
    pointerNormY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerNormX.set(0);
    pointerNormY.set(0);
  };

  const activeScenario =
    WORKFLOW_SCENARIOS.find((item) => item.id === activeScenarioId) ??
    WORKFLOW_SCENARIOS[0];

  return (
    <section
      ref={heroRef}
      id="topo"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#171A3B] pb-20 pt-14 text-white sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Pointer-responsive technological lattice & neural grid canvas */}
      <TechInteractiveBackground />

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Brand Manual corner geometric accents with smooth mouse parallax */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { x: frameTopLeftX, y: frameTopLeftY, rotate: frameRotate }
        }
        className="pointer-events-none absolute -left-24 -top-24 hidden h-64 w-64 opacity-50 lg:block"
      >
        <BrandGeometricFrames variant="dark" className="h-full w-full" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { x: frameBottomRightX, y: frameBottomRightY, rotate: frameRotate }
        }
        className="pointer-events-none absolute -bottom-24 -right-24 hidden h-72 w-72 opacity-45 lg:block"
      >
        <BrandGeometricFrames variant="dark" className="h-full w-full" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 text-sm font-medium tracking-wide text-[#7FC6A4]"
            >
              Soluções para negócios
            </motion.p>

            <TextEffect
              as="h1"
              per="word"
              preset="fade-in-blur"
              className="max-w-2xl text-balance font-[Poppins] text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white"
            >
              Micro e Macro soluções para o dia a dia profissional
            </TextEffect>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-[62ch] text-base leading-[1.7] text-[#CBD2E1] sm:text-lg"
            >
              Desenvolvemos sistemas prontos com inteligência artificial integrados ao
              WhatsApp, focados em automatizar atendimentos, otimizar processos e aumentar
              a produtividade de empresas e profissionais. Nossas soluções ajudam a
              reduzir tarefas operacionais, melhorar a comunicação com clientes e gerar
              mais eficiência no dia a dia do seu negócio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#solucoes"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#7FC6A4] px-6 py-3 text-sm font-semibold text-[#171A3B] transition-colors duration-150 hover:bg-[#6AB591] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Conheça nossas soluções</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#produtos"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#171A3B]/60 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#7FC6A4] hover:text-[#7FC6A4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6A4]"
              >
                Explorar produtos
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Interactive WhatsApp Workflow Simulator */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                spotlightColor="rgba(127, 198, 164, 0.14)"
                borderGlowColor="rgba(127, 198, 164, 0.6)"
                className="rounded-2xl border border-white/15 bg-[#10122B]/90 p-5 backdrop-blur-md sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-[Poppins] text-sm font-semibold text-white">
                      Fluxo integrado ao WhatsApp
                    </p>
                    <p className="text-xs text-[#A8B0C4]">
                      Rotina organizada sem sistemas complexos
                    </p>
                  </div>
                  <motion.div
                    animate={
                      shouldReduceMotion ? undefined : { rotate: [0, -6, 6, 0] }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: 'easeInOut',
                    }}
                  >
                    <MessageSquareText
                      className="h-5 w-5 text-[#7FC6A4]"
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>

                {/* AnimatedBackground interactive scenario tabs */}
                <div
                  role="tablist"
                  aria-label="Exemplos de automação no WhatsApp"
                  className="mb-5 grid grid-cols-3 gap-1 rounded-lg bg-white/5 p-1"
                >
                  <AnimatedBackground
                    defaultValue="agendamentos"
                    onValueChange={(id) => {
                      if (id) setActiveScenarioId(id);
                    }}
                    className="rounded-md bg-[#7FC6A4]"
                  >
                    {WORKFLOW_SCENARIOS.map((scenario) => (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={activeScenarioId === scenario.id}
                        data-id={scenario.id}
                        className={`min-h-[38px] cursor-pointer rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          activeScenarioId === scenario.id
                            ? 'text-[#171A3B]'
                            : 'text-[#CBD2E1] hover:text-white'
                        }`}
                      >
                        {scenario.label}
                      </button>
                    ))}
                  </AnimatedBackground>
                </div>

                {/* Animated Conversation Simulation */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScenario.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5"
                  >
                    <p className="text-xs font-medium text-[#F4DC4C]">
                      {activeScenario.title}
                    </p>

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.04 }}
                      className="rounded-xl rounded-tl-sm border border-white/10 bg-white/5 p-3.5 text-sm leading-relaxed text-[#E5E8F0]"
                    >
                      <p>{activeScenario.incoming}</p>
                      <span className="mt-1.5 block text-right text-[11px] tabular-nums text-[#A8B0C4]">
                        {activeScenario.time}
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.1 }}
                      className="rounded-xl rounded-tr-sm border border-[#7FC6A4]/30 bg-[#7FC6A4]/12 p-3.5 text-sm leading-relaxed text-white"
                    >
                      <p>{activeScenario.outgoing}</p>
                      <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[11px] tabular-nums text-[#7FC6A4]">
                        <span>{activeScenario.time}</span>
                        <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </motion.div>

                    {/* Structured outcome bar */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.16 }}
                      className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 bg-[#171A3B] p-3.5"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7FC6A4]/15 text-[#7FC6A4]">
                        {activeScenario.id === 'financeiro' ? (
                          <TrendingUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-[Poppins] text-xs font-semibold text-white">
                          {activeScenario.summaryTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-[#CBD2E1]">
                          {activeScenario.summaryDetail}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
