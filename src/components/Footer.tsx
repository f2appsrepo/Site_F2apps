export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171A3B] py-12 text-white sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <a
            href="#topo"
            className="inline-flex items-center"
            aria-label="F2 APPS - Voltar ao topo"
          >
            <img
              src="/assets/aistudio/Branca_92f6e2e5.png"
              alt="F2 APPS"
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#CBD2E1]"
          >
            <a href="#sobre" className="transition-colors hover:text-[#7FC6A4]">
              Sobre Nós
            </a>
            <a href="#fundadores" className="transition-colors hover:text-[#7FC6A4]">
              O que é F2?
            </a>
            <a href="#solucoes" className="transition-colors hover:text-[#7FC6A4]">
              Soluções
            </a>
            <a href="#produtos" className="transition-colors hover:text-[#7FC6A4]">
              Produtos
            </a>
            <a href="#beneficios" className="transition-colors hover:text-[#7FC6A4]">
              Benefícios
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#A8B0C4] sm:flex-row sm:items-center">
          <p>© {currentYear} F2 APPS. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>@F2.APPS</span>
            <span aria-hidden="true">·</span>
            <span>f2apps.com</span>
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
