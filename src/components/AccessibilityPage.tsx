import {
  Accessibility,
  ArrowLeft,
  BookOpen,
  Contrast,
  Eye,
  Headphones,
  Keyboard,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Type,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

interface AccessibilityPageProps {
  onBackToHome: () => void;
  onOpenDrawer: () => void;
}

const KEYBOARD_SHORTCUTS = [
  { keys: 'Alt + 1', action: 'Saltar diretamente para o conteúdo principal da página (padrão eMAG).' },
  { keys: 'Alt + 2', action: 'Mover o foco para o menu principal de navegação.' },
  { keys: 'Alt + A', action: 'Abrir ou fechar o painel lateral de Preferências de Acessibilidade.' },
  { keys: 'Tab / Shift + Tab', action: 'Avançar ou retroceder entre todos os links, botões e controles interativos.' },
  { keys: 'Setas ← / →', action: 'Alternar entre as abas "Texto Acessível & Áudio" e "Cartilha Visual (PDF)" no leitor.' },
  { keys: 'Esc', action: 'Fechar imediatamente o painel de acessibilidade, o leitor de cartilhas ou o menu mobile.' },
];

export function AccessibilityPage({
  onBackToHome,
  onOpenDrawer,
}: AccessibilityPageProps) {
  const {
    resolvedTheme,
    contrastMode,
    cvdMode,
    fontScale,
    wideSpacing,
    forceReduceMotion,
    toggleQuickTheme,
    setContrastMode,
    setWideSpacing,
  } = useAccessibility();

  return (
    <div className="pb-20">
      {/* Cabeçalho da Página de Acessibilidade */}
      <section
        aria-labelledby="a11y-page-heading"
        className="hero-bracis-bg py-14 text-cloud sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="focus-dark inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/60 bg-navy-deep/75 px-4 py-2 text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" focusable="false" />
            Voltar para as Cartilhas
          </button>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Conformidade WCAG 2.2 (AA/AAA) · Padrão eMAG · IC/UFMT
          </p>
          <h1
            id="a11y-page-heading"
            className="mt-2 font-display text-[clamp(2.8rem,6vw,4.75rem)] uppercase leading-[0.95] text-cloud"
          >
            Acessibilidade Digital neste Portal
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/95 sm:text-lg">
            Este portal educacional foi projetado desde a base com foco em design inclusivo para
            que pessoas com deficiência visual, daltonismo, baixa visão, dificuldades cognitivas,
            mobilidade reduzida ou pessoas idosas possam ler, baixar e compartilhar as 4
            cartilhas de Segurança da Informação com autonomia.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="focus-dark inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-leaf px-5 py-2.5 text-sm font-bold text-cloud hover:bg-leaf-hover"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" focusable="false" />
              Abrir Painel de Preferências (Alt + A)
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-12 max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Seção 1: Recursos disponíveis e testes rápidos */}
        <section aria-labelledby="recursos-a11y-heading">
          <h2
            id="recursos-a11y-heading"
            className="font-display text-4xl uppercase tracking-wide text-ink-heading"
          >
            Recursos de Acessibilidade Disponíveis
          </h2>
          <p className="mt-2 text-base text-ink-secondary">
            Todas as configurações funcionam 100% no seu navegador, ficam salvas localmente e
            atuam tanto na interface quanto dentro da visualização das cartilhas.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Modo Escuro */}
            <article className="themed-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3 text-ink-accent">
                  <Moon className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                    Modo Escuro (Dark Mode)
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Respeita automaticamente a preferência do seu sistema operacional
                  (<code>prefers-color-scheme</code>) e permite alternância manual a qualquer
                  momento, reduzindo o cansaço visual em ambientes com pouca luz sem sacrificar o
                  contraste.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border-token pt-4">
                <span className="text-xs font-bold uppercase text-ink-secondary">
                  Atual: {resolvedTheme === 'dark' ? 'Escuro' : 'Claro'}
                </span>
                <button
                  type="button"
                  onClick={toggleQuickTheme}
                  className="min-h-[44px] rounded-lg border border-border-token bg-subtle px-4 py-2 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  Alternar Claro / Escuro
                </button>
              </div>
            </article>

            {/* Alto Contraste */}
            <article className="themed-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3 text-ink-accent">
                  <Contrast className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                    Perfis de Alto Contraste (19:1 a 21:1)
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Além de atender ao padrão WCAG AA/AAA no tema normal, oferece dois modos
                  dedicados: <strong>Alto Contraste Escuro</strong> (preto, branco e amarelo vivo)
                  e <strong>Alto Contraste Claro</strong> (papel branco e tinta preta pura com
                  bordas reforçadas de 2px).
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-token pt-4">
                <span className="text-xs font-bold uppercase text-ink-secondary">
                  Atual:{' '}
                  {contrastMode === 'standard'
                    ? 'Padrão'
                    : contrastMode === 'high-dark'
                      ? 'Alto Escuro'
                      : 'Alto Claro'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setContrastMode(contrastMode === 'high-dark' ? 'standard' : 'high-dark')
                  }
                  className="min-h-[44px] rounded-lg border border-border-token bg-subtle px-4 py-2 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  {contrastMode === 'high-dark' ? 'Voltar ao Padrão' : 'Testar Alto Contraste'}
                </button>
              </div>
            </article>

            {/* Daltonismo */}
            <article className="themed-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3 text-ink-accent">
                  <Eye className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                    Filtros para Daltonismo
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Matrizes ópticas SVG aplicadas no navegador para <strong>Protanopia</strong>,{' '}
                  <strong>Deuteranopia</strong>, <strong>Tritanopia</strong> e{' '}
                  <strong>Acromatopsia</strong>. Os filtros atuam sobre o portal e diretamente
                  sobre as páginas renderizadas das cartilhas no leitor integrado.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border-token pt-4">
                <span className="text-xs font-bold uppercase text-ink-secondary">
                  Filtro atual: {cvdMode === 'none' ? 'Nenhum' : cvdMode}
                </span>
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="min-h-[44px] rounded-lg border border-border-token bg-subtle px-4 py-2 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  Escolher Filtro
                </button>
              </div>
            </article>

            {/* Tipografia, Espaçamento e Movimento */}
            <article className="themed-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3 text-ink-accent">
                  <Type className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                    Tipografia, Espaçamento e Movimento
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Escala relativa de texto (<code>100%</code>, <code>112,5%</code> e{' '}
                  <code>125%</code>), modo de <strong>Espaçamento Ampliado</strong> (WCAG 1.4.12)
                  e suporte completo a <code>prefers-reduced-motion</code> (além de chave manual
                  para remover translações e animações).
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border-token pt-4">
                <span className="text-xs font-bold uppercase text-ink-secondary">
                  Fonte: {fontScale}% · Animações: {forceReduceMotion ? 'Reduzidas' : 'Auto'}
                </span>
                <button
                  type="button"
                  onClick={() => setWideSpacing(!wideSpacing)}
                  className="min-h-[44px] rounded-lg border border-border-token bg-subtle px-4 py-2 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  {wideSpacing ? 'Espaçamento Normal' : 'Espaçamento Amplo'}
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Seção 2: Leitura Acessível e Status do Audiobook */}
        <section
          aria-labelledby="leitor-audiobook-heading"
          className="themed-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 text-ink-accent">
            <BookOpen className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
            <h2
              id="leitor-audiobook-heading"
              className="font-display text-3xl uppercase tracking-wide text-ink-heading sm:text-4xl"
            >
              Leitor Acessível das Cartilhas e Sistema de Audiobook
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border-token bg-subtle p-5">
              <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                Modo Texto Acessível (HTML) + Visualizador PDF
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                Como as cartilhas originais em PDF possuem diagramação artística em estilo colagem,
                cada cartilha conta com uma versão em <strong>Texto Estruturado</strong> organizada
                por capítulos, com transcrição das mensagens de golpe simuladas — garantindo
                leitura linear perfeita em leitores de tela (NVDA, JAWS, VoiceOver e TalkBack) e
                conforto em celulares. Na segunda aba, o <strong>Visualizador PDF em Canvas</strong>{' '}
                permite inspecionar as páginas originais com zoom e filtros visuais aplicados.
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-border-token bg-subtle/80 p-5">
              <div className="flex items-center gap-2 text-ink-accent">
                <Headphones className="h-5 w-5" aria-hidden="true" focusable="false" />
                <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading">
                  Sistema de Audiobook (Em Produção)
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                A interface do player de audiobook e a estrutura de capítulos já estão integradas
                ao portal, mas encontram-se <strong>visualmente inativadas</strong> neste momento
                enquanto as faixas de narração pré-processadas em português estão em produção.
                Enquanto isso, utilize a aba <em>Texto Acessível</em> com seu leitor de tela ou o
                leitor em voz alta nativo do sistema.
              </p>
            </div>
          </div>
        </section>

        {/* Seção 3: Tabela de Atalhos de Teclado */}
        <section aria-labelledby="atalhos-heading">
          <div className="flex items-center gap-3 text-ink-accent">
            <Keyboard className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
            <h2
              id="atalhos-heading"
              className="font-display text-3xl uppercase tracking-wide text-ink-heading sm:text-4xl"
            >
              Atalhos de Teclado (Padrão eMAG e WCAG 2.2)
            </h2>
          </div>

          <div className="themed-card mt-5 overflow-x-auto rounded-2xl">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Lista de atalhos de teclado disponíveis no portal de cartilhas
              </caption>
              <thead>
                <tr className="border-b border-border-token bg-subtle">
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-ink-heading"
                  >
                    Combinação de Teclas
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-ink-heading"
                  >
                    Função
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-token">
                {KEYBOARD_SHORTCUTS.map((item) => (
                  <tr key={item.keys}>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono font-bold text-ink-accent">
                      <kbd className="rounded-md border border-border-token bg-subtle px-2.5 py-1 text-xs">
                        {item.keys}
                      </kbd>
                    </td>
                    <td className="px-5 py-3.5 text-ink-primary">{item.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Seção 4: Compromisso Institucional */}
        <section
          aria-labelledby="declaracao-heading"
          className="themed-callout rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-header text-gold"
            >
              <Accessibility className="h-6 w-6" aria-hidden="true" focusable="false" />
            </span>
            <div>
              <h2
                id="declaracao-heading"
                className="font-display text-3xl uppercase tracking-wide text-ink-heading"
              >
                Declaração de Acessibilidade e Melhoria Contínua
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-primary sm:text-base">
                Este portal é mantido no âmbito da disciplina de{' '}
                <strong>Segurança de Redes — Instituto de Computação (UFMT)</strong>. Todos os
                elementos interativos foram dimensionados com alvos amplos (WCAG 2.2 SC 2.5.8),
                anéis de foco de alto contraste (SC 2.4.7) e marcação semântica completa. Caso
                encontre qualquer barreira de acesso, entre em contato com a coordenação do
                projeto no IC/UFMT.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-ink-accent">
                <Sparkles className="h-4 w-4" aria-hidden="true" focusable="false" />
                <span>Última revisão de acessibilidade: Projeto de Extensão 2026/2</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
