import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { InView } from './motion-primitives/in-view';
import { SpotlightCard } from './motion-primitives/spotlight';
import { BrandGeometricFrames } from './BrandGeometricFrames';

interface Founder {
  name: string;
  role: string;
  bio: string;
  photo: string;
}

const FOUNDERS: Founder[] = [
  {
    name: 'Felipe Fortunato',
    role: 'Direção de Negócios e Design',
    bio: 'Empreendedor e Analista de Marketing Sênior, com graduação em Administração e pós-graduação em Marketing. Responsável pela estratégia de mercado, gestão comercial e direção de UX/UI, integrando a identidade visual à eficácia das nossas soluções.',
    photo: '/assets/aistudio/Felipe_Fortunato_0e31a3f5.png',
  },
  {
    name: 'André Fortunato',
    role: 'Tecnologia e Desenvolvimento',
    bio: 'Analista de Sistemas, graduado em Análise de Sistemas e pós-graduado em Banco de Dados, com 27 anos de experiência na USP. Responsável pela base tecnológica e pelo desenvolvimento das soluções da F2 APPS.',
    photo: '/assets/aistudio/Andr__Fortunato_SEM_fundo_56d0e9bb.png',
  },
];

export function FoundersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="fundadores"
      className="relative overflow-hidden border-b border-[#171A3B]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <BrandGeometricFrames
        variant="light"
        className="absolute -right-24 top-10 hidden h-64 w-64 opacity-25 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <InView className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
            Origem e Liderança
          </p>
          <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
            O que é F2?
          </h2>

          {/* Brand Manual Page 5 visual origin diagram with spring pop */}
          <div className="mt-8 flex flex-col items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7FC6A4]/20 font-[Poppins] text-2xl font-bold text-[#171A3B]"
            >
              F2
            </motion.div>
            <div className="mt-3 flex items-center justify-center gap-6 text-sm font-medium text-[#171A3B] sm:gap-12">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-1.5"
              >
                <ArrowDownRight className="h-4 w-4 text-[#7FC6A4]" aria-hidden="true" />
                Felipe <strong className="font-semibold text-[#171A3B]">F</strong>ortunato
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="inline-flex items-center gap-1.5"
              >
                <ArrowDownRight className="h-4 w-4 text-[#7FC6A4]" aria-hidden="true" />
                André <strong className="font-semibold text-[#171A3B]">F</strong>ortunato
              </motion.span>
            </div>
          </div>

          <p className="mt-7 text-base leading-[1.75] text-[#4E556B] sm:text-lg">
            O nome F2 nasce da história dos fundadores Felipe Fortunato e André
            Fortunato. Representa a união de dois Fortunatos com uma visão em comum:
            desenvolver soluções digitais com inteligência artificial para automatizar
            processos e facilitar a rotina de empresas e profissionais.
          </p>
        </InView>

        {/* Spotlight Founder Cards with Kinetic Brand-Framed Cutout Portraits */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {FOUNDERS.map((founder, idx) => (
            <InView
              key={founder.name}
              transition={{
                duration: 0.45,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard
                spotlightColor="rgba(127, 198, 164, 0.18)"
                borderGlowColor="rgba(23, 26, 59, 0.55)"
                className="group h-full rounded-2xl border border-[#171A3B]/12 bg-[#F5F5F4] p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
              >
                <div className="flex h-full flex-col gap-6 sm:flex-row sm:items-start">
                  {/* Brand Manual inspired portrait frame with hover geometric rotation */}
                  <div className="relative mx-auto h-52 w-44 shrink-0 overflow-hidden rounded-xl border border-[#171A3B]/15 bg-[#171A3B] sm:mx-0">
                    <svg
                      viewBox="0 0 180 210"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                    >
                      <rect
                        x="22"
                        y="26"
                        width="136"
                        height="156"
                        stroke="#7FC6A4"
                        strokeWidth="1.5"
                        className="origin-center transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105"
                      />
                      <rect
                        x="22"
                        y="26"
                        width="136"
                        height="156"
                        stroke="#F4DC4C"
                        strokeWidth="1.5"
                        transform="rotate(9 90 104)"
                        className="origin-center transition-transform duration-500 ease-out group-hover:rotate-6 group-hover:scale-105"
                      />
                    </svg>
                    <img
                      src={founder.photo}
                      alt={`${founder.name} — ${founder.role}`}
                      className="relative z-10 h-full w-full object-cover object-top pt-2 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                    <div>
                      <h3 className="font-[Poppins] text-xl font-bold text-[#171A3B]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#4E556B]">
                        {founder.role}
                      </p>
                      <p className="mt-4 text-base leading-[1.68] text-[#171A3B]/85">
                        {founder.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </InView>
          ))}
        </div>

        <InView className="mt-12 flex justify-center">
          <motion.a
            href="#contato"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#171A3B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#10122B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A3B]"
          >
            <span>Tirar minhas dúvidas</span>
            <ArrowRight className="h-4 w-4 text-[#7FC6A4] transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>
        </InView>
      </div>
    </section>
  );
}
