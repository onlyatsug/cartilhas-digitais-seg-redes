import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  MessageSquareWarning,
  Printer,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Booklet } from '../data/booklets';
import { BOOKLET_CONTENT } from '../data/bookletContent';
import { AudiobookPlayer } from './AudiobookPlayer';

const PdfCanvasViewer = lazy(() =>
  import('./PdfCanvasViewer').then((mod) => ({ default: mod.PdfCanvasViewer }))
);

interface BookletReaderModalProps {
  booklet: Booklet | null;
  initialChapterId?: string | null;
  onClose: () => void;
}

type ReaderTab = 'accessible' | 'pdf';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function BookletReaderModal({
  booklet,
  initialChapterId,
  onClose,
}: BookletReaderModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ReaderTab>('accessible');
  const [activeChapterId, setActiveChapterId] = useState<string>('');
  const [copiedShare, setCopiedShare] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const tabAccessibleRef = useRef<HTMLButtonElement>(null);
  const tabPdfRef = useRef<HTMLButtonElement>(null);

  // Inicializa aba e capítulo ao abrir ou trocar de cartilha
  useEffect(() => {
    if (!booklet) return;
    setActiveTab('accessible');
    setCopiedShare(false);
    const chapters = BOOKLET_CONTENT[booklet.id];
    const targetId = initialChapterId || chapters[0]?.id || '';
    setActiveChapterId(targetId);

    if (initialChapterId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`chapter-${initialChapterId}`);
        el?.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [booklet, initialChapterId, shouldReduceMotion]);

  // ScrollSpy via IntersectionObserver dentro da área rolável do modal
  useEffect(() => {
    if (!booklet || activeTab !== 'accessible') return;
    const root = scrollContainerRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const articles = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter-id]'));
    if (articles.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-chapter-id');
          if (id) setActiveChapterId(id);
        }
      },
      {
        root,
        rootMargin: '-10% 0px -65% 0px',
        threshold: 0.05,
      }
    );

    articles.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [booklet, activeTab]);

  // Focus trap + Escape + bloqueio de scroll do fundo
  useEffect(() => {
    if (!booklet) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [booklet, onClose]);

  if (!booklet) return null;

  const chapters = BOOKLET_CONTENT[booklet.id];

  const handleJumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const el = document.getElementById(`chapter-${chapterId}`);
    el?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleShareBooklet = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#cartilha=${booklet.id}`;
    const shareData = {
      title: `Cartilha: ${booklet.title} — IC/UFMT`,
      text: `${booklet.subtitle} — Guia gratuito de Segurança da Informação (UFMT).`,
      url: shareUrl,
    };

    try {
      if (typeof navigator.share === 'function') {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // Usuário cancelou compartilhamento nativo; ignora
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // Fallback silencioso
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      if (activeTab === 'accessible') {
        setActiveTab('pdf');
        tabPdfRef.current?.focus();
      } else {
        setActiveTab('accessible');
        tabAccessibleRef.current?.focus();
      }
    }
  };

  return (
    <div
      className="print-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-booklet-title"
        aria-describedby="modal-booklet-desc"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 12 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.15 : 0.22 }}
        className="print-modal-shell flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border-token bg-surface text-ink-primary shadow-2xl"
      >
        {/* Cabeçalho do Leitor */}
        <div className="print-header-clean flex flex-wrap items-center justify-between gap-4 border-b border-white/15 bg-navy px-5 py-4 text-cloud sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
              {booklet.audienceLabel} · {booklet.pages}
            </p>
            <h2
              id="modal-booklet-title"
              className="mt-0.5 truncate font-display text-2xl uppercase tracking-wide text-cloud sm:text-3xl"
            >
              {booklet.title}
            </h2>
            <p id="modal-booklet-desc" className="sr-only">
              Leitor acessível da cartilha {booklet.title} com duas abas: Texto Acessível
              estruturado e visualização das páginas originais em PDF. Pressione Escape para
              fechar.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleShareBooklet()}
              aria-label={`Compartilhar link direto da cartilha ${booklet.title}`}
              className="focus-dark inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 px-3.5 py-2 text-xs font-bold text-cloud transition-colors hover:bg-white/20 sm:text-sm"
            >
              {copiedShare ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" focusable="false" />
                  <span>Link copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" aria-hidden="true" focusable="false" />
                  <span className="hidden sm:inline">Compartilhar</span>
                </>
              )}
            </button>

            <a
              href={booklet.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir PDF de ${booklet.title} em nova guia`}
              className="focus-dark inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 px-3.5 py-2 text-xs font-bold text-cloud transition-colors hover:bg-white/20 sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" focusable="false" />
              <span className="hidden sm:inline">Nova Guia</span>
            </a>

            <a
              href={booklet.pdfUrl}
              download={booklet.downloadFilename}
              aria-label={`Baixar PDF leve da cartilha ${booklet.title} (${booklet.fileSize})`}
              className="focus-dark inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-leaf px-3.5 py-2 text-xs font-bold text-cloud transition-colors hover:bg-leaf-hover sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" focusable="false" />
              <span>PDF ({booklet.fileSize})</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar leitor da cartilha"
              className="focus-dark inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-gold/70 bg-navy-deep px-3.5 py-2 text-xs font-bold text-gold transition-colors hover:bg-gold hover:text-ink sm:text-sm"
            >
              <X className="h-4 w-4" aria-hidden="true" focusable="false" />
              Fechar
            </button>
          </div>
        </div>

        {/* Abas WAI-ARIA: Texto Acessível vs PDF Visual */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-border-token bg-subtle px-5 py-2.5 sm:px-6">
          <div
            role="tablist"
            aria-label="Modo de visualização da cartilha"
            className="flex flex-wrap gap-2"
          >
            <button
              ref={tabAccessibleRef}
              id="tab-accessible"
              role="tab"
              type="button"
              aria-selected={activeTab === 'accessible'}
              aria-controls="panel-accessible"
              tabIndex={activeTab === 'accessible' ? 0 : -1}
              onClick={() => setActiveTab('accessible')}
              onKeyDown={handleTabKeyDown}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                activeTab === 'accessible'
                  ? 'bg-cta-bg text-cta-text shadow-sm'
                  : 'border border-border-token bg-surface text-ink-primary hover:bg-page'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" focusable="false" />
              Texto Acessível &amp; Áudio
            </button>

            <button
              ref={tabPdfRef}
              id="tab-pdf"
              role="tab"
              type="button"
              aria-selected={activeTab === 'pdf'}
              aria-controls="panel-pdf"
              tabIndex={activeTab === 'pdf' ? 0 : -1}
              onClick={() => setActiveTab('pdf')}
              onKeyDown={handleTabKeyDown}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                activeTab === 'pdf'
                  ? 'bg-cta-bg text-cta-text shadow-sm'
                  : 'border border-border-token bg-surface text-ink-primary hover:bg-page'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" focusable="false" />
              Cartilha Visual (PDF)
            </button>
          </div>

          {activeTab === 'accessible' && (
            <button
              type="button"
              onClick={() => window.print()}
              aria-label={`Imprimir versão simplificada em texto da cartilha ${booklet.title}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-token bg-surface px-3.5 py-2 text-xs font-bold text-ink-primary transition-colors hover:bg-page"
            >
              <Printer className="h-4 w-4" aria-hidden="true" focusable="false" />
              <span>Imprimir Texto</span>
            </button>
          )}
        </div>

        {/* Conteúdo das Abas */}
        <div
          ref={scrollContainerRef}
          className="print-modal-scroll flex-1 overflow-y-auto bg-page"
        >
          {activeTab === 'accessible' ? (
            <div
              id="panel-accessible"
              role="tabpanel"
              aria-labelledby="tab-accessible"
              className="cvd-scope mx-auto max-w-5xl space-y-6 p-4 sm:p-6"
            >
              {/* Player de Audiobook (inativado visualmente até inclusão dos áudios) */}
              <div className="no-print">
                <AudiobookPlayer booklet={booklet} />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Índice lateral de capítulos com ScrollSpy (sem alterar hash da URL) */}
                <nav
                  aria-label="Índice de capítulos da cartilha"
                  className="no-print lg:col-span-4"
                >
                  <div className="themed-card sticky top-4 rounded-xl p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
                      Capítulos desta Cartilha
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {chapters.map((chapter) => {
                        const isActive = activeChapterId === chapter.id;
                        return (
                          <li key={chapter.id}>
                            <button
                              type="button"
                              onClick={() => handleJumpToChapter(chapter.id)}
                              aria-current={isActive ? 'location' : undefined}
                              className={`block min-h-[40px] w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                                isActive
                                  ? 'bg-cta-bg text-cta-text'
                                  : 'text-ink-primary hover:bg-subtle'
                              }`}
                            >
                              {chapter.title}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </nav>

                {/* Texto estruturado e acessível */}
                <div className="space-y-6 lg:col-span-8">
                  {chapters.map((chapter) => (
                    <article
                      key={chapter.id}
                      id={`chapter-${chapter.id}`}
                      data-chapter-id={chapter.id}
                      aria-labelledby={`heading-${chapter.id}`}
                      className="themed-card scroll-mt-4 rounded-2xl p-5 sm:p-7"
                    >
                      <h3
                        id={`heading-${chapter.id}`}
                        className="font-display text-3xl uppercase tracking-wide text-ink-heading"
                      >
                        {chapter.title}
                      </h3>

                      <div className="mt-4 space-y-4">
                        {chapter.blocks.map((block, bIdx) => {
                          if (block.type === 'paragraph' || block.type === 'note') {
                            return (
                              <div
                                key={bIdx}
                                className={
                                  block.type === 'note'
                                    ? 'themed-callout rounded-xl p-4'
                                    : undefined
                                }
                              >
                                {block.heading && (
                                  <p className="mb-1 text-sm font-bold text-ink-accent">
                                    {block.heading}
                                  </p>
                                )}
                                <p className="text-base leading-relaxed text-ink-primary">
                                  {block.text}
                                </p>
                              </div>
                            );
                          }

                          if (block.type === 'simulation') {
                            return (
                              <figure
                                key={bIdx}
                                className="rounded-xl border-l-4 border-gold-border bg-subtle p-4"
                              >
                                <figcaption className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-accent">
                                  <MessageSquareWarning
                                    className="h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                    focusable="false"
                                  />
                                  {block.heading}
                                </figcaption>
                                <blockquote className="mt-2 text-sm italic leading-relaxed text-ink-primary">
                                  {block.text}
                                </blockquote>
                              </figure>
                            );
                          }

                          const isAlert = block.type === 'alert';
                          const Icon = isAlert
                            ? AlertTriangle
                            : block.type === 'protect'
                              ? ShieldCheck
                              : CheckCircle2;

                          return (
                            <div
                              key={bIdx}
                              className="rounded-xl border border-border-token bg-subtle p-4"
                            >
                              {block.heading && (
                                <p className="flex items-center gap-2 text-sm font-bold text-ink-heading">
                                  <Icon
                                    className="h-4 w-4 shrink-0 text-ink-accent"
                                    aria-hidden="true"
                                    focusable="false"
                                  />
                                  {block.heading}
                                </p>
                              )}
                              {block.items && (
                                <ul className="mt-2.5 space-y-2">
                                  {block.items.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-sm leading-relaxed text-ink-primary sm:text-base"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-accent"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {block.source && (
                                <p className="mt-3 text-xs font-medium text-ink-secondary">
                                  Fontes citadas na cartilha: {block.source}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div id="panel-pdf" role="tabpanel" aria-labelledby="tab-pdf">
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[50vh] items-center justify-center p-8 text-sm font-semibold text-ink-secondary"
                  >
                    Carregando motor visual do PDF…
                  </div>
                }
              >
                <PdfCanvasViewer pdfUrl={booklet.pdfUrl} title={booklet.title} />
              </Suspense>
            </div>
          )}
        </div>

        {/* Rodapé com opção de PDF em Alta Resolução para impressão */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-border-token bg-surface px-5 py-3 text-xs text-ink-secondary sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Filtros de daltonismo, modo escuro e contraste aplicam-se automaticamente nesta
              leitura.
            </span>
            {booklet.printPdfUrl && (
              <a
                href={booklet.printPdfUrl}
                download={`Impressao-${booklet.downloadFilename}`}
                className="font-bold text-ink-accent underline underline-offset-2 hover:opacity-80"
              >
                Baixar PDF Alta Resolução para Impressão ({booklet.printFileSize})
              </a>
            )}
          </div>
          <span className="font-bold text-ink-heading">
            Atalhos: Setas (abas/páginas) · Esc (fechar)
          </span>
        </div>
      </motion.div>
    </div>
  );
}
