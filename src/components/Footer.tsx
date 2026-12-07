import { getLocalizedSitePath } from '../i18n/locale';
import { useSiteDictionary } from '../i18n/siteTranslations';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const dict = useSiteDictionary();

  return (
    <footer className="bg-[#171A3B] py-12 text-white sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <a
            href="#topo"
            className="inline-flex items-center"
            aria-label={dict.footer.backToTopAria}
          >
            <img
              src="/assets/aistudio/Branca_92f6e2e5.png"
              alt="F2 APPS"
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          <nav
            aria-label={dict.footer.linksAria}
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#CBD2E1]"
          >
            <a href="#sobre" className="transition-colors hover:text-[#7FC6A4]">
              {dict.footer.links.sobre}
            </a>
            <a href="#fundadores" className="transition-colors hover:text-[#7FC6A4]">
              {dict.footer.links.fundadores}
            </a>
            <a href="#solucoes" className="transition-colors hover:text-[#7FC6A4]">
              {dict.footer.links.solucoes}
            </a>
            <a href="#produtos" className="transition-colors hover:text-[#7FC6A4]">
              {dict.footer.links.produtos}
            </a>
            <a href="#beneficios" className="transition-colors hover:text-[#7FC6A4]">
              {dict.footer.links.beneficios}
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#A8B0C4] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={getLocalizedSitePath('pt')}
                hrefLang="pt-BR"
                className="transition-colors hover:text-white"
              >
                Português
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={getLocalizedSitePath('en')}
                hrefLang="en"
                className="transition-colors hover:text-white"
              >
                English
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={getLocalizedSitePath('es')}
                hrefLang="es"
                className="transition-colors hover:text-white"
              >
                Español
              </a>
            </div>
            <span aria-hidden="true">·</span>
            <span>@F2.APPS</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:contato.f2apps@gmail.com"
              className="transition-colors hover:text-white"
            >
              contato.f2apps@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
