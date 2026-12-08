import { GraduationCap, Accessibility, Users, Shield } from 'lucide-react';

const INSTITUTIONAL_PILLARS = [
  {
    label: 'Instituição',
    title: 'UFMT',
    detail: 'Universidade Federal de Mato Grosso — Campus Cuiabá',
    icon: GraduationCap,
  },
  {
    label: 'Unidade Acadêmica',
    title: 'Instituto de Computação',
    detail: 'Disciplina de Segurança de Redes · Semestre 2026/2',
    icon: Shield,
  },
  {
    label: 'Projeto de Extensão',
    title: 'Educação Digital',
    detail: 'Cartilhas de prevenção a golpes digitais e engenharia social',
    icon: Users,
  },
  {
    label: 'Acessibilidade Web',
    title: 'WCAG 2.2 AA/AAA',
    detail: 'Modo escuro, alto contraste, daltonismo e leitura estruturada',
    icon: Accessibility,
  },
];

export function InstitutionalSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="scroll-mt-24 bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-accent">
            Realização Acadêmica e Compromisso Social
          </p>
          <h2
            id="sobre-heading"
            className="mt-1 font-display text-4xl uppercase tracking-wide text-ink-heading sm:text-5xl"
          >
            Sobre o Projeto de Extensão
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Este acervo foi produzido por estudantes da disciplina de{' '}
            <strong className="font-semibold text-ink-primary">Segurança de Redes</strong> do{' '}
            <strong className="font-semibold text-ink-primary">
              Instituto de Computação (UFMT)
            </strong>{' '}
            com o propósito de democratizar o conhecimento sobre segurança da informação para
            toda a comunidade mato-grossense e brasileira.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-border-token bg-subtle p-6 text-center"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold"
                >
                  <Icon className="h-6 w-6" aria-hidden="true" focusable="false" />
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
                  {item.label}
                </span>
                <h3 className="mt-1 font-display text-2xl uppercase tracking-wide text-ink-heading">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
