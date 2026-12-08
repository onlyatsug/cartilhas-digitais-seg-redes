import { motion, useReducedMotion } from 'framer-motion';
import { Hand, PhoneOff, PhoneCall, ShieldCheck } from 'lucide-react';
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

        <div className="themed-callout mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-header text-cloud"
              >
                <ShieldCheck className="h-6 w-6" aria-hidden="true" focusable="false" />
              </span>
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-ink-heading sm:text-3xl">
                  Caiu em um golpe? Não sinta vergonha — aja rápido
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-primary sm:text-[0.95rem]">
                  Avise seu banco imediatamente para acionar o{' '}
                  <strong>MED (Mecanismo Especial de Devolução do Pix)</strong>, registre um{' '}
                  <strong>Boletim de Ocorrência</strong> na Delegacia Virtual da Polícia Civil
                  e, em casos envolvendo pessoas idosas ou crianças, conte também com o{' '}
                  <strong>Disque 100</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
