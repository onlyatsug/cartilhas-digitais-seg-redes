import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, CheckCircle2, Download, FileText, Headphones, Share2 } from 'lucide-react';
import type { Booklet } from '../data/booklets';
import { getCardHoverProps, getFadeUpVariants } from '../lib/motion';

interface BookletCardProps {
  booklet: Booklet;
  index: number;
  onPreview: (booklet: Booklet, triggerEl: HTMLElement | null, chapterId?: string) => void;
}

export function BookletCard({ booklet, index, onPreview }: BookletCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const audioAvailable = booklet.audiobook.available;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#cartilha=${booklet.id}`;
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({
          title: `Cartilha: ${booklet.title} — IC/UFMT`,
          text: booklet.subtitle,
          url: shareUrl,
        });
        return;
      }
    } catch {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <motion.article
      aria-labelledby={`card-title-${booklet.id}`}
      variants={getFadeUpVariants(shouldReduceMotion, index * 0.06)}
      whileHover={getCardHoverProps(shouldReduceMotion)}
      className="themed-card group relative flex flex-col overflow-hidden rounded-2xl transition-shadow duration-200 hover:shadow-card-hover"
    >
      {/* Faixa superior de cor do público-alvo */}
      <div aria-hidden="true" className={`h-2 w-full ${booklet.accent.barClass}`} />

      <div className="flex flex-1 flex-col gap-6 p-6 sm:flex-row sm:p-7">
        {/* Coluna da Capa real do PDF */}
        <div className="flex shrink-0 flex-col items-center sm:w-44 md:w-48">
          <div className="relative w-44 overflow-hidden rounded-xl border border-border-token bg-subtle shadow-md sm:w-full">
            <img
              src={booklet.coverUrl}
              alt={booklet.coverAlt}
              width={600}
              height={848}
              loading="lazy"
              className="motion-safe-transform aspect-[420/594] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold text-ink-secondary">
            <span className="inline-flex items-center gap-1 rounded-md bg-subtle px-2.5 py-1 text-ink-primary">
              <FileText className="h-3.5 w-3.5 text-ink-accent" aria-hidden="true" focusable="false" />
              {booklet.pages}
            </span>
            <span className="rounded-md bg-subtle px-2.5 py-1 text-ink-primary">
              PDF Leve · {booklet.fileSize}
            </span>
          </div>
        </div>

        {/* Coluna de Conteúdo e Ações */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide ${booklet.accent.pillClass}`}
            >
              {booklet.audienceLabel}
            </span>

            <h3
              id={`card-title-${booklet.id}`}
              className="mt-3 font-display text-3xl uppercase leading-tight text-ink-heading sm:text-[2.15rem]"
            >
              {booklet.title}
            </h3>

            <p className="mt-1 text-sm font-semibold leading-snug text-ink-accent">
              {booklet.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
              {booklet.description}
            </p>

            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-heading">
                Principais temas abordados:
              </p>
              <ul
                aria-label={`Temas abordados na cartilha ${booklet.title}`}
                className="mt-2 space-y-1.5"
              >
                {booklet.highlights.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-sm leading-snug text-ink-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-accent"
                      aria-hidden="true"
                      focusable="false"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Botões de Ação (WCAG 2.2: alvos >= 44px; Audiobook inativado visualmente) */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border-token pt-5">
            <a
              href={booklet.pdfUrl}
              download={booklet.downloadFilename}
              aria-label={`Baixar PDF leve da cartilha ${booklet.title} para ${booklet.shortCategory} (${booklet.fileSize})`}
              className="motion-safe-transform inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-cta-bg px-4 py-2.5 text-sm font-bold text-cta-text shadow-sm transition-all duration-200 hover:bg-cta-hover sm:flex-none sm:px-5"
            >
              <Download
                className="motion-safe-transform h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
                focusable="false"
              />
              Baixar PDF
            </a>

            <button
              type="button"
              onClick={(event) => onPreview(booklet, event.currentTarget)}
              aria-haspopup="dialog"
              aria-label={`Ler cartilha ${booklet.title} no leitor acessível com texto estruturado e PDF`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border-2 border-border-token bg-surface px-4 py-2.5 text-sm font-bold text-ink-accent transition-colors duration-200 hover:bg-subtle sm:flex-none sm:px-5"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" focusable="false" />
              Ler Cartilha
            </button>

            <button
              type="button"
              onClick={() => void handleShare()}
              aria-label={`Compartilhar link direto da cartilha ${booklet.title}`}
              title="Compartilhar link desta cartilha"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-border-token bg-subtle px-3 py-2 text-xs font-bold text-ink-primary transition-colors hover:bg-page"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-ink-accent" aria-hidden="true" focusable="false" />
                  <span role="status">Copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" aria-hidden="true" focusable="false" />
                  <span className="sr-only">Compartilhar</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={!audioAvailable}
              aria-disabled={!audioAvailable}
              title={
                audioAvailable
                  ? `Ouvir audiobook de ${booklet.title}`
                  : booklet.audiobook.unavailableReason
              }
              aria-label={
                audioAvailable
                  ? `Ouvir audiobook da cartilha ${booklet.title}`
                  : `Audiobook da cartilha ${booklet.title} indisponível no momento — em breve`
              }
              onClick={(event) => {
                if (!audioAvailable) return;
                onPreview(booklet, event.currentTarget);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold ${
                audioAvailable
                  ? 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                  : 'cursor-not-allowed border-dashed border-border-token bg-subtle/60 text-ink-secondary opacity-65'
              }`}
            >
              <Headphones className="h-4 w-4" aria-hidden="true" focusable="false" />
              <span>Audiobook ({booklet.audiobook.durationLabel})</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
