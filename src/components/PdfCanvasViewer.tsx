import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Contrast, ZoomIn, ZoomOut } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  pdfUrl: string;
  title: string;
}

/**
 * Renderizador client-side em <canvas> via pdfjs-dist.
 * Permite aplicar filtros SVG de daltonismo (via .cvd-scope) e adaptação
 * de Modo Escuro / Alto Contraste diretamente sobre as páginas visuais do PDF.
 */
export function PdfCanvasViewer({ pdfUrl, title }: PdfCanvasViewerProps) {
  const { resolvedTheme, contrastMode } = useAccessibility();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.15);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderingPage, setRenderingPage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [adaptDarkCanvas, setAdaptDarkCanvas] = useState<boolean>(
    () => contrastMode === 'high-dark' || resolvedTheme === 'dark'
  );

  // Carrega o documento PDF quando a URL muda
  useEffect(() => {
    let cancelled = false;
    setLoadingDoc(true);
    setErrorMsg(null);
    setPageNumber(1);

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

  // Renderiza a página atual no <canvas>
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
        const viewport = page.getViewport({ scale });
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
  }, [pageNumber, scale, loadingDoc]);

  return (
    <div className="flex flex-col">
      {/* Barra de controles do visualizador PDF */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-token bg-subtle px-4 py-3">
        <div className="flex items-center gap-2">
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

          <span
            role="status"
            aria-live="polite"
            className="px-2 text-sm font-bold text-ink-primary"
          >
            {loadingDoc ? 'Carregando…' : `Página ${pageNumber} de ${numPages}`}
          </span>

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
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.15).toFixed(2))))}
            aria-label="Diminuir zoom da página do PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface text-ink-primary hover:bg-page"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" focusable="false" />
          </button>

          <span className="min-w-[3.5rem] text-center text-xs font-bold text-ink-secondary">
            {Math.round(scale * 100)}%
          </span>

          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2, Number((s + 0.15).toFixed(2))))}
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
      <div className="cvd-scope flex min-h-[55vh] items-start justify-center overflow-auto bg-page p-4 sm:p-6">
        {errorMsg ? (
          <div className="max-w-lg rounded-xl border border-border-token bg-surface p-6 text-center text-sm text-ink-primary">
            {errorMsg}
          </div>
        ) : (
          <div className="relative">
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
              className="max-w-full rounded-lg border border-border-token shadow-lg"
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
