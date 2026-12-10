import { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { BOOKLETS, type AudienceId, type Booklet } from '../data/booklets';

interface QuizOption {
  id: string;
  label: string;
  isSafe: boolean;
  feedback: string;
}

interface QuizScenario {
  id: string;
  bookletId: AudienceId;
  chapterId: string;
  badge: string;
  situation: string;
  options: QuizOption[];
}

const QUIZ_SCENARIOS: QuizScenario[] = [
  {
    id: 'q-idosos',
    bookletId: 'idosos',
    chapterId: 'parentes-bancos',
    badge: 'Idosos e Familiares',
    situation:
      'Você recebe uma mensagem no WhatsApp de um número desconhecido usando a foto do seu filho: “Oi! Troquei de número e preciso pagar uma conta urgente HOJE. Faz um Pix? Não dá pra atender ligação agora.”',
    options: [
      {
        id: 'a',
        label: 'Fazer o Pix rápido para ajudar antes que a conta vença.',
        isSafe: false,
        feedback:
          'Atenção: este é o golpe clássico do “falso parente”. Golpistas copiam a foto de perfil, criam urgência e sempre evitam ligação ou chamada de vídeo.',
      },
      {
        id: 'b',
        label: 'Aplicar a Regra da Pausa: não transferir e ligar para o número antigo ou fazer chamada de vídeo.',
        isSafe: true,
        feedback:
          'Correto! Parar, ignorar a pressão e confirmar por ligação ou vídeo no número antigo derruba quase 100% dos golpes de falso parente.',
      },
    ],
  },
  {
    id: 'q-adultos',
    bookletId: 'adultos',
    chapterId: 'falsa-central',
    badge: 'Público Adulto',
    situation:
      'Alguém liga dizendo ser da central de segurança do seu banco, afirma que há uma compra suspeita e pede o código de 6 dígitos que acabou de chegar no seu SMS para “cancelar a operação”.',
    options: [
      {
        id: 'a',
        label: 'Informar o código de SMS rapidamente para bloquear a compra falsa.',
        isSafe: false,
        feedback:
          'Perigo: esse código é justamente a chave para o golpista invadir sua conta ou aprovar transferências. Bancos reais nunca pedem códigos de SMS ou senhas por telefone.',
      },
      {
        id: 'b',
        label: 'Desligar imediatamente e ligar você mesmo para o número oficial atrás do seu cartão.',
        isSafe: true,
        feedback:
          'Excelente! Desligar (e usar outro telefone se a ligação foi em telefone fixo) e procurar o canal oficial impede o golpe da falsa central bancária.',
      },
    ],
  },
  {
    id: 'q-jovens',
    bookletId: 'jovens',
    chapterId: 'desinformacao-empregos',
    badge: 'Jovens',
    situation:
      'Um recrutador manda mensagem no WhatsApp oferecendo salário alto sem exigir experiência, usando um e-mail @gmail.com, e pede um Pix de R$ 60 para “taxa de cadastro e exame”.',
    options: [
      {
        id: 'a',
        label: 'Pagar a taxa para garantir a vaga antes que preencham.',
        isSafe: false,
        feedback:
          'É golpe de emprego falso! Empresas sérias nunca cobram taxas via Pix para participar de processos seletivos nem conduzem contratações oficiais apenas por e-mail pessoal.',
      },
      {
        id: 'b',
        label: 'Não pagar nada, não enviar documentos e confirmar a vaga no site oficial ou LinkedIn da empresa.',
        isSafe: true,
        feedback:
          'Acertou! Sempre valide a empresa em canais oficiais e jamais pague taxas antecipadas ou envie fotos de documentos a desconhecidos.',
      },
    ],
  },
  {
    id: 'q-criancas',
    bookletId: 'criancas',
    chapterId: 'tempo-recomendado',
    badge: 'Pais e Crianças (0–7 anos)',
    situation:
      'Para acalmar uma criança de 1 ano e meio antes de dormir, os responsáveis deixam o celular reproduzindo vídeos no modo automático (autoplay) por 40 minutos.',
    options: [
      {
        id: 'a',
        label: 'Evitar telas antes dos 2 anos, desativar o autoplay e priorizar leitura e interação calma antes de dormir.',
        isSafe: true,
        feedback:
          'Correto! A Sociedade Brasileira de Pediatria (SBP 2024) e a OMS recomendam evitar telas para menores de 2 anos e manter uma rotina sem telas de 1 a 2 horas antes do sono.',
      },
      {
        id: 'b',
        label: 'Manter os vídeos ligados, pois desenhos infantis não afetam o sono nem a linguagem.',
        isSafe: false,
        feedback:
          'Cuidado: segundo a SBP e a OMS, o excesso de telas na primeira infância — especialmente perto da hora de dormir — prejudica o sono e reduz estímulos essenciais para a linguagem.',
      },
    ],
  },
];

interface QuickQuizSectionProps {
  onOpenBookletChapter: (
    booklet: Booklet,
    triggerEl: HTMLElement | null,
    chapterId?: string
  ) => void;
}

export function QuickQuizSection({ onOpenBookletChapter }: QuickQuizSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const scenario = QUIZ_SCENARIOS[selectedIndex];
  const chosenOptionId = answers[scenario.id];
  const chosenOption = scenario.options.find((opt) => opt.id === chosenOptionId);
  const booklet = BOOKLETS.find((b) => b.id === scenario.bookletId)!;

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_SCENARIOS.filter((s) => {
    const picked = answers[s.id];
    return s.options.some((o) => o.id === picked && o.isSafe);
  }).length;

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-accent">
              Prática Interativa Baseada nas 4 Cartilhas
            </p>
            <h2
              id="quiz-heading"
              className="mt-1 font-display text-4xl uppercase tracking-wide text-ink-heading sm:text-5xl"
            >
              Teste Rápido: É Golpe ou Atitude Segura?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-secondary">
              Escolha um dos 4 cenários reais abaixo e veja na hora como se proteger.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              role="status"
              aria-live="polite"
              className="rounded-full border border-border-token bg-surface px-4 py-2 text-xs font-bold text-ink-heading"
            >
              Acertos: {correctCount} / {QUIZ_SCENARIOS.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSelectedIndex(0);
                }}
                aria-label="Reiniciar respostas do teste rápido"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-token bg-subtle px-3.5 py-1.5 text-xs font-bold text-ink-primary hover:bg-page"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
                Reiniciar
              </button>
            )}
          </div>
        </div>

        {/* Seletor de cenários */}
        <div
          role="group"
          aria-label="Escolher cenário do teste rápido"
          className="mt-6 flex flex-wrap gap-2"
        >
          {QUIZ_SCENARIOS.map((item, idx) => {
            const isActive = idx === selectedIndex;
            const picked = answers[item.id];
            const isCorrect = item.options.some((o) => o.id === picked && o.isSafe);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-cta-bg text-cta-text shadow-sm'
                    : 'border border-border-token bg-surface text-ink-primary hover:bg-subtle'
                }`}
              >
                <span>
                  {idx + 1}. {item.badge}
                </span>
                {picked &&
                  (isCorrect ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" focusable="false" />
                  ) : (
                    <XCircle className="h-4 w-4" aria-hidden="true" focusable="false" />
                  ))}
              </button>
            );
          })}
        </div>

        {/* Cartão do Cenário Ativo */}
        <div className="themed-card mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-ink-accent">
            <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false" />
            <span className="text-xs font-bold uppercase tracking-[0.14em]">
              Cenário {selectedIndex + 1} de {QUIZ_SCENARIOS.length} · {scenario.badge}
            </span>
          </div>

          <p className="mt-3 text-lg font-semibold leading-relaxed text-ink-primary">
            {scenario.situation}
          </p>

          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-ink-secondary">
            Qual é a atitude mais segura?
          </p>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {scenario.options.map((option) => {
              const isSelected = chosenOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [scenario.id]: option.id }))
                  }
                  aria-pressed={isSelected}
                  className={`flex min-h-[56px] items-start gap-3 rounded-xl border-2 p-4 text-left text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'border-ink-accent bg-subtle text-ink-heading'
                      : 'border-border-token bg-surface text-ink-primary hover:bg-subtle'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-token bg-page text-xs font-bold uppercase"
                  >
                    {option.id}
                  </span>
                  <span className="leading-snug">{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback acessível imediato */}
          {chosenOption && (
            <div
              role="status"
              aria-live="polite"
              className="themed-callout mt-6 rounded-xl p-5"
            >
              <div className="flex items-start gap-3">
                {chosenOption.isSafe ? (
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-leaf"
                    aria-hidden="true"
                    focusable="false"
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 h-6 w-6 shrink-0 text-ink-accent"
                    aria-hidden="true"
                    focusable="false"
                  />
                )}
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-heading sm:text-base">
                    {chosenOption.isSafe
                      ? 'Resposta segura!'
                      : 'Atenção — essa atitude representa risco!'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-primary">
                    {chosenOption.feedback}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={(e) =>
                        onOpenBookletChapter(booklet, e.currentTarget, scenario.chapterId)
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta-bg px-4 py-2 text-xs font-bold text-cta-text hover:bg-cta-hover sm:text-sm"
                    >
                      Aprofundar na Cartilha de {booklet.shortCategory}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" focusable="false" />
                    </button>

                    {selectedIndex < QUIZ_SCENARIOS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setSelectedIndex((prev) => prev + 1)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-token bg-surface px-4 py-2 text-xs font-bold text-ink-primary hover:bg-page sm:text-sm"
                      >
                        Próximo cenário →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
