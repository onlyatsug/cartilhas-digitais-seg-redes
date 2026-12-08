import { motion, useReducedMotion } from 'framer-motion';
import { BOOKLETS, type AudienceId, type Booklet } from '../data/booklets';
import { getStaggerContainerVariants, VIEWPORT_ONCE } from '../lib/motion';
import { BookletCard } from './BookletCard';

interface BookletsSectionProps {
  activeFilter: AudienceId | 'all';
  onFilterChange: (filter: AudienceId | 'all') => void;
  onPreview: (booklet: Booklet, triggerEl: HTMLButtonElement | null) => void;
}

const FILTER_OPTIONS: { id: AudienceId | 'all'; label: string }[] = [
  { id: 'all', label: 'Todas (4)' },
  { id: 'criancas', label: 'Crianças' },
  { id: 'jovens', label: 'Jovens' },
  { id: 'adultos', label: 'Adultos' },
  { id: 'idosos', label: 'Idosos' },
];

export function BookletsSection({
  activeFilter,
  onFilterChange,
  onPreview,
}: BookletsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const filteredBooklets =
    activeFilter === 'all'
      ? BOOKLETS
      : BOOKLETS.filter((item) => item.id === activeFilter);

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
              As 4 Cartilhas Educativas
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-secondary">
              Cada material foi elaborado com linguagem acessível e recomendações práticas
              adequadas à realidade de cada faixa etária. Escolha uma cartilha para ler em
              texto estruturado, visualizar o PDF com filtros ou baixar gratuitamente.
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

        <p role="status" aria-live="polite" className="sr-only">
          Exibindo {filteredBooklets.length}{' '}
          {filteredBooklets.length === 1 ? 'cartilha' : 'cartilhas'} de segurança da
          informação.
        </p>

        <motion.div
          key={activeFilter}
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
      </div>
    </section>
  );
}
