import {
  ArrowRight,
  Building2,
  Stethoscope,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { InView } from './motion-primitives/in-view';
import { SpotlightCard } from './motion-primitives/spotlight';
import { useSiteDictionary } from '../i18n/siteTranslations';

const CASE_ICONS = [Stethoscope, Building2, Wrench, TrendingUp];

export function UseCasesSection() {
  const shouldReduceMotion = useReducedMotion();
  const dict = useSiteDictionary();

  return (
    <section
      id="casos-de-uso"
      className="border-b border-[#171A3B]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <InView className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
            {dict.useCases.eyebrow}
          </p>
          <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
            {dict.useCases.title}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#4E556B] sm:text-lg">
            {dict.useCases.subtitle}
          </p>
        </InView>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {dict.useCases.items.map((item, idx) => {
            const Icon = CASE_ICONS[idx] ?? Stethoscope;
            return (
              <InView
                key={item.index}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="group h-full"
                >
                  <SpotlightCard
                    spotlightColor="rgba(127, 198, 164, 0.14)"
                    borderGlowColor="rgba(23, 26, 59, 0.4)"
                    className="flex h-full flex-col justify-between rounded-2xl border border-[#171A3B]/12 bg-[#F5F5F4]/65 p-7 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E556B]">
                          <span className="font-[Poppins] tabular-nums">
                            {item.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.segment}</span>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#171A3B] shadow-xs transition-colors duration-200 group-hover:bg-[#171A3B] group-hover:text-[#7FC6A4]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-5 font-[Poppins] text-xl font-bold text-[#171A3B]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.7] text-[#4E556B] sm:text-base">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#171A3B]/10 pt-5">
                      <a
                        href={item.solutionHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A3B] transition-colors hover:text-[#2D5E4B] whitespace-nowrap"
                      >
                        <span>{item.solutionCta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href={item.toolHref}
                        className="inline-flex items-center text-xs font-semibold text-[#2D5E4B] underline decoration-[#7FC6A4] underline-offset-4 transition-colors hover:text-[#171A3B] whitespace-nowrap"
                      >
                        {item.toolLabel}
                      </a>
                    </div>
                  </SpotlightCard>
                </motion.article>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
