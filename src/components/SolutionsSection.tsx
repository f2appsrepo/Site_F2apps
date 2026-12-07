import { Check, Layers, Workflow } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { InView } from './motion-primitives/in-view';
import { SpotlightCard } from './motion-primitives/spotlight';
import { useSiteDictionary } from '../i18n/siteTranslations';

const SOLUTION_ICONS = [Layers, Workflow];

export function SolutionsSection() {
  const shouldReduceMotion = useReducedMotion();
  const dict = useSiteDictionary();

  return (
    <section
      id="solucoes"
      className="border-b border-[#171A3B]/10 bg-[#F5F5F4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <InView className="lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
              {dict.solutions.eyebrow}
            </p>
            <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
              {dict.solutions.title}
            </h2>
          </InView>

          <InView
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 text-base leading-[1.7] text-[#4E556B] lg:col-span-6"
          >
            <p>{dict.solutions.intro1}</p>
            <p>{dict.solutions.intro2}</p>
          </InView>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {dict.solutions.cards.map((solution, idx) => {
            const Icon = SOLUTION_ICONS[idx] ?? Layers;
            return (
              <InView
                key={solution.index}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group h-full"
                >
                  <SpotlightCard
                    spotlightColor="rgba(127, 198, 164, 0.16)"
                    borderGlowColor="rgba(23, 26, 59, 0.45)"
                    className="flex h-full flex-col justify-between rounded-2xl border border-[#171A3B]/12 bg-white p-7 sm:p-9"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-[Poppins] text-sm font-semibold tabular-nums text-[#4E556B]">
                            {solution.index}
                          </span>
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#171A3B] text-[#7FC6A4] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                        </div>

                        <h3 className="mt-6 font-[Poppins] text-2xl font-bold text-[#171A3B]">
                          {solution.title}
                        </h3>

                        <p className="mt-3 text-base leading-[1.7] text-[#4E556B]">
                          {solution.description}
                        </p>
                      </div>

                      <ul className="mt-8 space-y-3 border-t border-[#171A3B]/10 pt-6">
                        {solution.highlights.map((item, itemIdx) => (
                          <motion.li
                            key={item}
                            initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.3,
                              delay: 0.15 + itemIdx * 0.07,
                            }}
                            className="flex items-start gap-3 text-sm font-medium text-[#171A3B]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#4E556B] transition-colors group-hover:text-[#7FC6A4]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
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
