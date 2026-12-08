import { Accessibility, ArrowUp, ShieldCheck } from 'lucide-react';
import { BOOKLETS } from '../data/booklets';

interface FooterProps {
  onNavigateAccessibility: () => void;
  onScrollTop: () => void;
}

export function Footer({ onNavigateAccessibility, onScrollTop }: FooterProps) {
  return (
    <footer className="themed-footer cvd-scope text-fog">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-deep text-gold"
              >
                <ShieldCheck className="h-6 w-6" aria-hidden="true" focusable="false" />
              </span>
              <div>
                <p className="font-display text-2xl tracking-wider text-cloud">
                  SEGURANÇA DE REDES · IC/UFMT
                </p>
                <p className="text-sm font-medium text-gold">
                  Cuiabá, MT, Brasil · Projeto de Extensão 2026/2
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fog/90">
              Cartilhas digitais de distribuição gratuita focadas na prevenção a golpes
              digitais, engenharia social e uso saudável da tecnologia para todas as idades.
            </p>
          </div>

          <nav
            aria-label="Links diretos para download das cartilhas"
            className="md:col-span-4"
          >
            <p className="font-display text-xl uppercase tracking-wider text-gold">
              Download Direto (PDF)
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {BOOKLETS.map((booklet) => (
                <li key={booklet.id}>
                  <a
                    href={booklet.pdfUrl}
                    download={booklet.downloadFilename}
                    aria-label={`Baixar diretamente a cartilha ${booklet.title} para ${booklet.shortCategory} em PDF`}
                    className="focus-dark inline-block text-fog/90 underline-offset-4 transition-colors hover:text-cloud hover:underline"
                  >
                    {booklet.shortCategory}: {booklet.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            <a
              href="#acessibilidade"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAccessibility();
              }}
              className="focus-dark inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm font-bold text-cloud transition-colors hover:bg-white/20"
            >
              <Accessibility className="h-4 w-4" aria-hidden="true" focusable="false" />
              Guia de Acessibilidade
            </a>

            <button
              type="button"
              onClick={onScrollTop}
              aria-label="Voltar ao topo da página"
              className="focus-dark inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/60 bg-navy-deep px-4 py-2 text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" focusable="false" />
              Topo
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-fog/85 sm:flex-row">
          <p>© 2026 Instituto de Computação — UFMT. Material educacional aberto.</p>
          <p className="text-gold">
            Feito no IC/UFMT · Acessibilidade WCAG 2.2 AA/AAA &amp; eMAG
          </p>
        </div>
      </div>
    </footer>
  );
}
