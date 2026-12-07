import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  SiteLocale,
  getLocalizedCaixaPraticaPath,
  getLocalizedSitePath,
} from '../i18n/locale';
import { useSiteDictionary } from '../i18n/siteTranslations';

const LOCALES: Array<{ code: SiteLocale; label: string; title: string }> = [
  { code: 'pt', label: 'PT', title: 'Português' },
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'es', label: 'ES', title: 'Español' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dict = useSiteDictionary();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: dict.nav.links.sobre, href: '#sobre' },
    { label: dict.nav.links.fundadores, href: '#fundadores' },
    { label: dict.nav.links.solucoes, href: '#solucoes' },
    { label: dict.nav.links.produtos, href: '#produtos' },
    {
      label: dict.nav.links.caixaPratica,
      href: getLocalizedCaixaPraticaPath(dict.locale),
    },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#171A3B]/95 backdrop-blur-md">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#7FC6A4] via-[#F4DC4C] to-[#7FC6A4]"
      />
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#topo"
          className="inline-flex shrink-0 items-center py-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7FC6A4]"
          aria-label={dict.nav.logoAria}
        >
          <img
            src="/assets/aistudio/Branca_92f6e2e5.png"
            alt="F2 APPS"
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label={dict.nav.mainLabel}
          className="hidden items-center gap-6 lg:gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#CBD2E1] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7FC6A4]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#7FC6A4] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + CTA + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-white/15 bg-[#10122B]/80 p-0.5"
          >
            <Globe
              className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#7FC6A4] sm:inline"
              aria-hidden="true"
            />
            {LOCALES.map((loc) => {
              const active = dict.locale === loc.code;
              return (
                <a
                  key={loc.code}
                  href={getLocalizedSitePath(loc.code)}
                  hrefLang={loc.code === 'pt' ? 'pt-BR' : loc.code}
                  lang={loc.code === 'pt' ? 'pt-BR' : loc.code}
                  title={loc.title}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[30px] items-center rounded-md px-2 py-1 text-[11px] font-bold tracking-wider transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#7FC6A4] text-[#171A3B]'
                      : 'text-[#CBD2E1] hover:text-white'
                  }`}
                >
                  {loc.label}
                </a>
              );
            })}
          </div>

          <a
            href="#contato"
            className="hidden rounded-lg bg-[#7FC6A4] px-4 py-2 text-sm font-semibold text-[#171A3B] transition-colors duration-150 hover:bg-[#6AB591] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            {dict.nav.ctaDesktop}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6A4] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label={dict.nav.mobileLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 bg-[#171A3B] px-4 pb-6 pt-3 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-[#7FC6A4]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-white/10 pt-3">
                <a
                  href="#contato"
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#7FC6A4] px-4 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#6AB591]"
                >
                  {dict.nav.ctaMobile}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
