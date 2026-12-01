import {
  Clock,
  FolderKanban,
  MousePointerClick,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react';
import { InView } from './motion-primitives/in-view';

const BENEFITS = [
  {
    index: '01.',
    title: 'Economia de Tempo',
    description: 'Processos que antes levavam horas, agora são feitos em minutos.',
    icon: Clock,
  },
  {
    index: '02.',
    title: 'Mais Produtividade',
    description: 'Ferramentas pensadas para acelerar o dia a dia da sua equipe.',
    icon: Zap,
  },
  {
    index: '03.',
    title: 'Segurança e Confiança',
    description: 'Dados protegidos com tecnologia moderna e confiável.',
    icon: ShieldCheck,
  },
  {
    index: '04.',
    title: 'Facilidade de Uso',
    description:
      'Interfaces simples e intuitivas que qualquer pessoa domina rapidamente.',
    icon: MousePointerClick,
  },
  {
    index: '05.',
    title: 'Resultados Reais',
    description:
      'Soluções focadas em resolver problemas reais de maneira simples e prática.',
    icon: Target,
  },
  {
    index: '06.',
    title: 'Organização Total',
    description: 'Tudo no lugar certo, ao alcance de poucos cliques.',
    icon: FolderKanban,
  },
];

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="border-b border-[#171A3B]/10 bg-[#F5F5F4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <InView className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
            Benefícios
          </p>
          <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
            Por que escolher a F2 APPS?
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#4E556B] sm:text-lg">
            Tecnologia que faz a diferença no seu dia a dia, com foco em praticidade e
            resultados.
          </p>
        </InView>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <InView
                key={benefit.title}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#171A3B]/12 bg-white p-7 transition-colors duration-200 hover:border-[#171A3B]/30">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-[Poppins] text-xs font-semibold tabular-nums text-[#4E556B]">
                        {benefit.index}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F4] text-[#171A3B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-[Poppins] text-xl font-bold text-[#171A3B]">
                      {benefit.title}
                    </h3>

                    <p className="mt-2.5 text-base leading-[1.65] text-[#4E556B]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
