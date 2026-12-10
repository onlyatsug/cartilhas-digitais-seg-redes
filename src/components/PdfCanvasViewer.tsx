import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Contrast, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  pdfUrl: string;
  title: string;
}

/**
 * Renderizador client-side em <canvas> via pdfjs-dist com auto-ajuste de largura
 * (Fit-to-Width), navegação por teclado (←/→), salto direto de página, filtros SVG
 * de daltonismo (.cvd-scope) e adaptação de Modo Escuro sobre as páginas do PDF.
 */
export function PdfCanvasViewer({ pdfUrl, title }: PdfCanvasViewerProps) {
  const { resolvedTheme, contrastMode } = useAccessibility();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageInput, setPageInput] = useState('1');
  const [zoomPercent, setZoomPercent] = useState(100);
  const [targetWidth, setTargetWidth] = useState(680);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderingPage, setRenderingPage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [adaptDarkCanvas, setAdaptDarkCanvas] = useState<boolean>(
    () => contrastMode === 'high-dark' || resolvedTheme === 'dark'
  );

  // Sincroniza o input numérico quando pageNumber muda
  useEffect(() => {
    setPageInput(String(pageNumber));
  }, [pageNumber]);

  // Observa a largura útil do container para calcular Fit-to-Width consistente entre PDFs
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const available = el.clientWidth - 32;
      if (available > 0) {
        setTargetWidth(Math.min(Math.max(available, 280), 780));
      }
    };

    updateWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Carrega o documento PDF quando a URL muda
  useEffect(() => {
    let cancelled = false;
    setLoadingDoc(true);
    setErrorMsg(null);
    setPageNumber(1);
    setZoomPercent(100);

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      disableAutoFetch: true,
      disableStream: false,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void doc.destroy();
          return;
        }
        pdfDocRef.current = doc;
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMsg(
            'Não foi possível renderizar o PDF diretamente nesta janela. Use os botões acima para abrir em nova guia ou baixar o arquivo.'
          );
          setLoadingDoc(false);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
      if (pdfDocRef.current) {
        void pdfDocRef.current.destroy();
        pdfDocRef.current = null;
      }
    };
  }, [pdfUrl]);

  // Renderiza a página atual no <canvas> usando Fit-to-Width × zoomPercent
  useEffect(() => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas || loadingDoc) return;

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;
    setRenderingPage(true);

    doc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = targetWidth / baseViewport.width;
        const effectiveScale = fitScale * (zoomPercent / 100);
        const viewport = page.getViewport({ scale: effectiveScale });

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
        });
        return renderTask.promise;
      })
      .then(() => {
        if (!cancelled) setRenderingPage(false);
      })
      .catch(() => {
        if (!cancelled) setRenderingPage(false);
      });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pageNumber, zoomPercent, targetWidth, loadingDoc]);

  const commitPageInput = () => {
    if (numPages === 0) return;
    const parsed = Number.parseInt(pageInput, 10);
    if (Number.isNaN(parsed)) {
      setPageInput(String(pageNumber));
      return;
    }
    const clamped = Math.min(Math.max(1, parsed), numPages);
    setPageNumber(clamped);
    setPageInput(String(clamped));
  };

  const handleViewerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const targetTag = (event.target as HTMLElement | null)?.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

    if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      setPageNumber((p) => Math.max(1, p - 1));
    } else if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      setPageNumber((p) => Math.min(numPages || 1, p + 1));
    }
  };

  return (
    <div
      className="flex flex-col"
      onKeyDown={handleViewerKeyDown}
    >
      {/* Barra de controles do visualizador PDF */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-token bg-subtle px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1 || loadingDoc}
            aria-label="Ir para a página anterior do PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface px-3 text-sm font-bold text-ink-primary hover:bg-page disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" focusable="false" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="flex items-center gap-1.5 text-sm font-bold text-ink-primary">
            <label htmlFor="pdf-page-input" className="sr-only">
              Número da página atual
            </label>
            <span className="hidden text-xs font-semibold text-ink-secondary sm:inline">
              Página
            </span>
            <input
              id="pdf-page-input"
              type="number"
              min={1}
              max={numPages || 1}
              value={pageInput}
              disabled={loadingDoc}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={commitPageInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  commitPageInput();
                }
              }}
              aria-label={`Ir para a página (1 a ${numPages || 1})`}
              className="min-h-[44px] w-14 rounded-lg border border-border-token bg-surface px-2 text-center text-sm font-bold text-ink-primary"
            />
            <span role="status" aria-live="polite" className="text-sm font-bold text-ink-primary">
              {loadingDoc ? 'Carregando…' : `de ${numPages}`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            disabled={pageNumber >= numPages || loadingDoc}
            aria-label="Ir para a próxima página do PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface px-3 text-sm font-bold text-ink-primary hover:bg-page disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="hidden sm:inline">Próxima</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" focusable="false" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.max(60, z - 20))}
            aria-label="Diminuir zoom da página do PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface text-ink-primary hover:bg-page"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" focusable="false" />
          </button>

          <button
            type="button"
            onClick={() => setZoomPercent(100)}
            aria-label="Ajustar página à largura da tela (100%)"
            title="Ajustar à largura"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border-token bg-surface px-2.5 text-xs font-bold text-ink-primary hover:bg-page"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
            <span>{zoomPercent}%</span>
          </button>

          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.min(220, z + 20))}
            aria-label="Aumentar zoom da página do PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface text-ink-primary hover:bg-page"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" focusable="false" />
          </button>

          <button
            type="button"
            onClick={() => setAdaptDarkCanvas((prev) => !prev)}
            aria-pressed={adaptDarkCanvas}
            aria-label="Alternar adaptação de cores escuras nas páginas do PDF"
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors ${
              adaptDarkCanvas
                ? 'border-transparent bg-cta-bg text-cta-text'
                : 'border-border-token bg-surface text-ink-primary hover:bg-page'
            }`}
          >
            <Contrast className="h-4 w-4" aria-hidden="true" focusable="false" />
            <span>{adaptDarkCanvas ? 'Página Escura: Ativa' : 'Adaptar ao Modo Escuro'}</span>
          </button>
        </div>
      </div>

      {/* Área da Página (herda .cvd-scope para filtros de daltonismo dentro do PDF) */}
      <div
        ref={containerRef}
        tabIndex={0}
        aria-label={`Área da página do PDF ${title}. Use as setas esquerda e direita ou PageUp e PageDown para navegar entre páginas.`}
        className="cvd-scope flex min-h-[55vh] items-start justify-center overflow-auto bg-page p-4 sm:p-6"
      >
        {errorMsg ? (
          <div className="max-w-lg rounded-xl border border-border-token bg-surface p-6 text-center text-sm text-ink-primary">
            {errorMsg}
          </div>
        ) : (
          <div className="relative flex flex-col items-center">
            {(loadingDoc || renderingPage) && (
              <div
                role="status"
                aria-live="polite"
                className="mb-3 text-center text-xs font-semibold text-ink-secondary"
              >
                Renderizando página {pageNumber} da cartilha {title}…
              </div>
            )}
            <canvas
              ref={canvasRef}
              aria-label={`Página ${pageNumber} de ${numPages} da cartilha ${title}`}
              className="rounded-lg border border-border-token shadow-lg"
              style={{
                filter: adaptDarkCanvas ? 'invert(0.92) hue-rotate(180deg)' : undefined,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
