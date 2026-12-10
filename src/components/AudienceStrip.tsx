import { ArrowRight, RotateCcw } from 'lucide-react';
import { BOOKLETS, type AudienceId } from '../data/booklets';

interface AudienceStripProps {
  activeFilter: AudienceId | 'all';
  onSelectAudience: (audience: AudienceId | 'all') => void;
}

export function AudienceStrip({ activeFilter, onSelectAudience }: AudienceStripProps) {
  const handleSelect = (id: AudienceId) => {
    const isClearing = activeFilter === id;
    onSelectAudience(isClearing ? 'all' : id);
    if (!isClearing) {
      const target = document.getElementById('cartilhas');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      aria-labelledby="publico-strip-heading"
      className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 sm:-mt-14 sm:px-6 lg:px-8"
    >
      <div className="themed-card overflow-hidden rounded-xl shadow-strip">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-token px-6 py-4 sm:px-8">
          <h2
            id="publico-strip-heading"
            className="font-display text-2xl tracking-wider text-ink-secondary sm:text-3xl"
          >
            ESCOLHA A CARTILHA POR PÚBLICO-ALVO
          </h2>
          {activeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectAudience('all')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border-token bg-subtle px-3 py-1 text-xs font-bold text-ink-primary hover:bg-page"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
              Mostrar todas (5)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {BOOKLETS.filter(
            (b, i) => BOOKLETS.findIndex((o) => o.audience === b.audience) === i
          ).map((booklet) => {
            const count = BOOKLETS.filter((b) => b.audience === booklet.audience).length;
            const isSelected = activeFilter === booklet.audience;
            return (
              <button
                key={booklet.audience}
                type="button"
                onClick={() => handleSelect(booklet.audience)}
                aria-pressed={isSelected}
                aria-label={
                  isSelected
                    ? `Filtro ativo para ${booklet.shortCategory}. Clique novamente para exibir todas as 5 cartilhas.`
                    : count > 1
                      ? `Filtrar e visualizar as ${count} cartilhas para ${booklet.shortCategory}`
                      : `Filtrar e visualizar a cartilha para ${booklet.shortCategory}: ${booklet.title}`
                }
                className={`focus-dark group relative flex flex-col justify-between p-6 text-left transition-colors ${booklet.accent.stripBgClass} ${booklet.accent.stripTextClass} ${
                  isSelected ? 'ring-4 ring-inset ring-gold' : ''
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                    {count > 1 ? `${count} cartilhas` : booklet.pages}
                  </span>
                  <span className="mt-3 block font-display text-4xl leading-none tracking-wide text-white">
                    {booklet.shortCategory}
                  </span>
                  <span className="mt-2 block text-sm font-medium leading-snug text-white/95">
                    {count > 1 ? 'Para a pessoa idosa e para quem cuida' : booklet.ageNote}
                  </span>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 border-t border-white/25 pt-3 text-sm font-bold text-white">
                  {isSelected ? (
                    <>
                      Filtro ativo · Ver todas
                      <RotateCcw className="h-4 w-4" aria-hidden="true" focusable="false" />
                    </>
                  ) : (
                    <>
                      {count > 1 ? 'Ver cartilhas' : 'Ver cartilha'}
                      <ArrowRight
                        className="motion-safe-transform h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                        focusable="false"
                      />
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
