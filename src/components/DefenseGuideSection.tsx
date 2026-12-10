import { motion, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Hand,
  Landmark,
  Phone,
  PhoneCall,
  PhoneOff,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { getFadeUpVariants, getStaggerContainerVariants, VIEWPORT_ONCE } from '../lib/motion';

const PAUSE_STEPS = [
  {
    number: '01',
    title: 'Pare e Respire',
    description:
      'Golpistas quase sempre criam pressa, medo ou promessas boas demais para impedir você de raciocinar. Diante de qualquer urgência financeira ou pedido inesperado, interrompa a ação imediatamente.',
    icon: Hand,
  },
  {
    number: '02',
    title: 'Desligue e Não Clique',
    description:
      'Bancos verdadeiros nunca pedem senhas, códigos de 6 dígitos (SMS ou WhatsApp), instalação de aplicativos ou transferências Pix para uma "conta segura". Não clique em links suspeitos.',
    icon: PhoneOff,
  },
  {
    number: '03',
    title: 'Confirme por Canal Oficial',
    description:
      'Antes de transferir dinheiro ou compartilhar qualquer dado, ligue você mesmo para o familiar ou para o telefone oficial no verso do seu cartão — usando outro aparelho se recebeu ligação fixa.',
    icon: PhoneCall,
  },
];

export function DefenseGuideSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="regra-da-pausa"
      aria-labelledby="pausa-heading"
      className="scroll-mt-24 border-y border-border-token bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-accent">
            Protocolo Prático Contra Engenharia Social
          </p>
          <h2
            id="pausa-heading"
            className="mt-1 font-display text-4xl uppercase tracking-wide text-ink-heading sm:text-5xl"
          >
            A Regra da Pausa: 3 Passos Que Evitam Golpes
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-secondary">
            O golpista raramente invade seu aparelho — na maioria das vezes, ele tenta
            convencer você a entregar dados ou dinheiro. Combine este hábito com toda a
            família:
          </p>
        </div>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={getStaggerContainerVariants(shouldReduceMotion)}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {PAUSE_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.number}
                variants={getFadeUpVariants(shouldReduceMotion, index * 0.08)}
                className="flex flex-col rounded-2xl border border-border-token bg-subtle p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-header text-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" focusable="false" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl leading-none text-ink-secondary/40"
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl uppercase tracking-wide text-ink-heading">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>

        {/* Canais Oficiais de Resposta e Denúncia */}
        <div className="themed-callout mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-header text-cloud"
            >
              <ShieldCheck className="h-6 w-6" aria-hidden="true" focusable="false" />
            </span>
            <div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading sm:text-3xl">
                Caiu em um golpe? Não sinta vergonha — aja rápido pelos canais oficiais
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-primary sm:text-[0.95rem]">
                A culpa é sempre do criminoso. Guarde prints, comprovantes e números sem apagar
                as conversas e utilize os canais oficiais abaixo:
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1. Banco & MED */}
            <div className="flex flex-col justify-between rounded-xl border border-border-token bg-surface p-4">
              <div>
                <div className="flex items-center gap-2 text-ink-accent">
                  <Landmark className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false" />
                  <h4 className="font-display text-xl uppercase tracking-wide text-ink-heading">
                    Banco &amp; MED (Pix)
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Ligue imediatamente para o número no verso do cartão e solicite a abertura do{' '}
                  <strong className="text-ink-primary">
                    MED (Mecanismo Especial de Devolução)
                  </strong>
                  .
                </p>
              </div>
              <a
                href="https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saiba como funciona o MED no site oficial do Banco Central (abre em nova guia)"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-ink-accent underline underline-offset-4 hover:opacity-80"
              >
                Guia oficial do MED (BCB)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
              </a>
            </div>

            {/* 2. Delegacia Virtual MT */}
            <div className="flex flex-col justify-between rounded-xl border border-border-token bg-surface p-4">
              <div>
                <div className="flex items-center gap-2 text-ink-accent">
                  <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false" />
                  <h4 className="font-display text-xl uppercase tracking-wide text-ink-heading">
                    Delegacia Virtual (MT)
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Registre o Boletim de Ocorrência pela internet levando prints, links e
                  comprovantes do golpe.
                </p>
              </div>
              <a
                href="https://portal.sesp.mt.gov.br/delegacia-web/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar a Delegacia Web da Polícia Civil de Mato Grosso (abre em nova guia)"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-ink-accent underline underline-offset-4 hover:opacity-80"
              >
                Registrar B.O. online
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
              </a>
            </div>

            {/* 3. Procon MT */}
            <div className="flex flex-col justify-between rounded-xl border border-border-token bg-surface p-4">
              <div>
                <div className="flex items-center gap-2 text-ink-accent">
                  <Scale className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false" />
                  <h4 className="font-display text-xl uppercase tracking-wide text-ink-heading">
                    Procon MT
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Orientação e defesa do consumidor em compras online fraudulentas e cobranças
                  indevidas.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="tel:151"
                  aria-label="Ligar para o Procon no número 151"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-token bg-subtle px-3 py-1.5 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  <Phone className="h-3.5 w-3.5 text-ink-accent" aria-hidden="true" focusable="false" />
                  Disque 151
                </a>
                <a
                  href="tel:+556536132100"
                  aria-label="Ligar para o Procon Mato Grosso pelo telefone (65) 3613-2100"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-token bg-subtle px-3 py-1.5 text-xs font-bold text-ink-primary hover:bg-page"
                >
                  (65) 3613-2100
                </a>
              </div>
            </div>

            {/* 4. Disque 100 */}
            <div className="flex flex-col justify-between rounded-xl border border-border-token bg-surface p-4">
              <div>
                <div className="flex items-center gap-2 text-ink-accent">
                  <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false" />
                  <h4 className="font-display text-xl uppercase tracking-wide text-ink-heading">
                    Disque 100
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Canal gratuito 24h de Direitos Humanos para proteção de pessoas idosas,
                  crianças e adolescentes.
                </p>
              </div>
              <a
                href="tel:100"
                aria-label="Ligar gratuitamente para o Disque 100 de Direitos Humanos"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg bg-cta-bg px-3.5 py-1.5 text-xs font-bold text-cta-text hover:bg-cta-hover"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
                Ligar para 100
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
