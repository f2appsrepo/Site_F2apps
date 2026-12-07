import { motion, useReducedMotion } from 'motion/react';
import { InView } from './motion-primitives/in-view';
import { SpotlightCard } from './motion-primitives/spotlight';
import { useSiteDictionary } from '../i18n/siteTranslations';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const dict = useSiteDictionary();

  return (
    <section
      id="sobre"
      className="border-b border-[#171A3B]/10 bg-[#F5F5F4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Brand Mark & Pillars */}
          <InView className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
              {dict.about.eyebrow}
            </p>
            <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
              {dict.about.title}
            </h2>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group mt-8"
            >
              <SpotlightCard
                spotlightColor="rgba(127, 198, 164, 0.16)"
                borderGlowColor="rgba(23, 26, 59, 0.5)"
                className="relative flex items-center justify-center rounded-2xl border border-[#171A3B]/12 bg-white p-10 sm:p-12"
              >
                <img
                  src="/assets/aistudio/Azul_escuro_c92354d2.png"
                  alt={dict.about.logoAlt}
                  className="h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-36"
                  referrerPolicy="no-referrer"
                />
              </SpotlightCard>
            </motion.div>

            <div className="mt-8 divide-y divide-[#171A3B]/10 border-t border-[#171A3B]/10">
              {dict.about.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group py-4 transition-transform duration-200 hover:translate-x-1.5"
                >
                  <h3 className="font-[Poppins] text-base font-semibold text-[#171A3B]">
                    <span className="mr-2 tabular-nums text-[#4E556B] transition-colors group-hover:text-[#7FC6A4]">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E556B]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </InView>

          {/* Right Column: Institutional Narrative */}
          <InView
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pt-10"
          >
            <div className="space-y-6 text-base leading-[1.75] text-[#171A3B]/90 sm:text-lg">
              {dict.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === 0 ? 'font-medium text-[#171A3B]' : undefined}
                >
                  {paragraph}
                </p>
              ))}

              <SpotlightCard
                spotlightColor="rgba(127, 198, 164, 0.14)"
                borderGlowColor="rgba(127, 198, 164, 0.65)"
                className="rounded-xl border border-[#171A3B]/12 bg-white p-6"
              >
                <p className="font-[Poppins] text-base font-semibold leading-relaxed text-[#171A3B]">
                  {dict.about.highlightQuote}
                </p>
              </SpotlightCard>
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
