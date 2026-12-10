import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { BOOKLETS, type AudienceId, type Booklet } from '../data/booklets';
import { BOOKLET_CONTENT } from '../data/bookletContent';
import { getStaggerContainerVariants, VIEWPORT_ONCE } from '../lib/motion';
import { BookletCard } from './BookletCard';

interface BookletsSectionProps {
  activeFilter: AudienceId | 'all';
  onFilterChange: (filter: AudienceId | 'all') => void;
  onPreview: (booklet: Booklet, triggerEl: HTMLElement | null, chapterId?: string) => void;
}

const FILTER_OPTIONS: { id: AudienceId | 'all'; label: string }[] = [
  { id: 'all', label: 'Todas (5)' },
  { id: 'criancas', label: 'Crianças' },
  { id: 'jovens', label: 'Jovens' },
  { id: 'adultos', label: 'Adultos' },
  { id: 'idosos', label: 'Idosos' },
];

const QUICK_SEARCH_CHIPS = [
  { label: 'Pix e MED', query: 'MED' },
  { label: 'WhatsApp', query: 'WhatsApp' },
  { label: 'Falso Banco', query: 'banco' },
  { label: 'Tempo de Tela', query: 'tempo de tela' },
  { label: 'Loja Fake', query: 'loja' },
  { label: 'Emprego Falso', query: 'emprego' },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

interface ChapterSearchMatch {
  booklet: Booklet;
  chapterId: string;
  chapterTitle: string;
  snippet: string;
}

export function BookletsSection({
  activeFilter,
  onFilterChange,
  onPreview,
}: BookletsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length >= 2;

  const chapterMatches = useMemo<ChapterSearchMatch[]>(() => {
    if (!isSearching) return [];
    const needle = normalizeText(trimmedQuery);
    const results: ChapterSearchMatch[] = [];

    for (const booklet of BOOKLETS) {
      if (activeFilter !== 'all' && booklet.audience !== activeFilter) continue;
      const chapters = BOOKLET_CONTENT[booklet.id];

      for (const chapter of chapters) {
        const blockTexts: string[] = [];
        for (const block of chapter.blocks) {
          if (block.heading) blockTexts.push(block.heading);
          if (block.text) blockTexts.push(block.text);
          if (block.items) blockTexts.push(...block.items);
        }
        const combined = `${booklet.title} ${booklet.shortCategory} ${chapter.title} ${blockTexts.join(' ')}`;

        if (normalizeText(combined).includes(needle)) {
          const matchingLine =
            blockTexts.find((line) => normalizeText(line).includes(needle)) ||
            blockTexts[0] ||
            booklet.subtitle;

          results.push({
            booklet,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            snippet:
              matchingLine.length > 155 ? `${matchingLine.slice(0, 152)}…` : matchingLine,
          });
        }
      }
    }

    return results;
  }, [isSearching, trimmedQuery, activeFilter]);

  const filteredBooklets = useMemo(() => {
    const byAudience =
      activeFilter === 'all'
        ? BOOKLETS
        : BOOKLETS.filter((item) => item.audience === activeFilter);

    if (!isSearching) return byAudience;

    const matchedIds = new Set(chapterMatches.map((m) => m.booklet.id));
    const needle = normalizeText(trimmedQuery);
    return byAudience.filter(
      (b) =>
        matchedIds.has(b.id) ||
        normalizeText(`${b.title} ${b.subtitle} ${b.description} ${b.highlights.join(' ')}`).includes(
          needle
        )
    );
  }, [activeFilter, isSearching, chapterMatches, trimmedQuery]);

  return (
    <section
      id="cartilhas"
      aria-labelledby="cartilhas-heading"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-accent">
              Acervo Digital · IC/UFMT
            </p>
            <h2
              id="cartilhas-heading"
              className="mt-1 font-display text-4xl uppercase tracking-wide text-ink-heading sm:text-5xl"
            >
              As 5 Cartilhas Educativas
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-secondary">
              Cada material foi elaborado com linguagem acessível e recomendações práticas
              adequadas à realidade de cada faixa etária. Pesquise um golpe ou tema abaixo, ou
              escolha uma cartilha para ler online e baixar gratuitamente.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar cartilhas por público-alvo"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onFilterChange(option.id)}
                  aria-pressed={isActive}
                  aria-label={`Mostrar cartilhas: ${option.label}`}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-cta-bg text-cta-text shadow-sm'
                      : 'border border-border-token bg-surface text-ink-primary hover:bg-subtle'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Busca instantânea por golpe ou tema dentro das 5 cartilhas */}
        <div
          role="search"
          aria-label="Buscar golpes ou temas dentro das cartilhas"
          className="themed-card mt-8 rounded-2xl p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <label htmlFor="busca-golpes" className="sr-only">
                Pesquisar por golpe, situação ou tema nas 5 cartilhas
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-secondary"
                aria-hidden="true"
                focusable="false"
              />
              <input
                id="busca-golpes"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Está em dúvida se é golpe? Busque aqui (ex.: Pix, WhatsApp, banco, tempo de tela, emprego)…"
                className="min-h-[46px] w-full rounded-xl border border-border-token bg-subtle py-2.5 pl-11 pr-11 text-sm text-ink-primary placeholder:text-ink-secondary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-secondary hover:bg-surface hover:text-ink-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" focusable="false" />
                </button>
              )}
            </div>
          </div>

          {/* Chips rápidos de temas comuns */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
              Temas frequentes:
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const active = normalizeText(trimmedQuery) === normalizeText(chip.query);
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSearchQuery(active ? '' : chip.query)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                    active
                      ? 'border-transparent bg-cta-bg text-cta-text'
                      : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Resultados diretos por capítulo */}
          {isSearching && (
            <div
              role="region"
              aria-label="Capítulos encontrados na busca"
              className="mt-4 border-t border-border-token pt-4"
            >
              {chapterMatches.length > 0 ? (
                <>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-accent">
                    {chapterMatches.length}{' '}
                    {chapterMatches.length === 1
                      ? 'capítulo encontrado'
                      : 'capítulos encontrados'}{' '}
                    para “{trimmedQuery}”
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {chapterMatches.slice(0, 6).map((match) => (
                      <li
                        key={`${match.booklet.id}-${match.chapterId}`}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-border-token bg-subtle p-3.5"
                      >
                        <div>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold ${match.booklet.accent.pillClass}`}
                          >
                            {match.booklet.shortCategory} · {match.booklet.title}
                          </span>
                          <p className="mt-1.5 text-sm font-bold text-ink-heading">
                            {match.chapterTitle}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                            {match.snippet}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) =>
                            onPreview(match.booklet, e.currentTarget, match.chapterId)
                          }
                          className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg bg-surface px-3 py-1.5 text-xs font-bold text-ink-accent border border-border-token hover:bg-page"
                        >
                          Abrir este capítulo
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-subtle p-4 text-sm text-ink-secondary">
                  <span>
                    Nenhum capítulo encontrado para <strong>“{trimmedQuery}”</strong> no filtro
                    atual.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onFilterChange('all');
                    }}
                    className="min-h-[40px] rounded-lg border border-border-token bg-surface px-3.5 py-1.5 text-xs font-bold text-ink-primary hover:bg-page"
                  >
                    Limpar busca e filtros
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          Exibindo {filteredBooklets.length}{' '}
          {filteredBooklets.length === 1 ? 'cartilha' : 'cartilhas'} de segurança da
          informação.
        </p>

        {filteredBooklets.length > 0 && (
          <motion.div
            key={`${activeFilter}-${trimmedQuery}`}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={getStaggerContainerVariants(shouldReduceMotion)}
            className={`mt-10 grid grid-cols-1 gap-8 ${
              filteredBooklets.length === 1 ? 'mx-auto max-w-3xl' : 'xl:grid-cols-2'
            }`}
          >
            {filteredBooklets.map((booklet, index) => (
              <BookletCard
                key={booklet.id}
                booklet={booklet}
                index={index}
                onPreview={onPreview}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
