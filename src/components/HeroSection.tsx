import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, BookOpen, ShieldAlert } from 'lucide-react';
import { getFadeUpVariants } from '../lib/motion';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="topo"
      aria-labelledby="hero-heading"
      className="hero-bracis-bg relative overflow-hidden text-cloud"
    >
      {/* Marca d'água vetorial decorativa inspirada na árvore-circuito do BRACIS 2026 */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 600 600"
        fill="none"
        className="hero-watermark pointer-events-none absolute -left-16 top-1/2 h-[110%] w-auto -translate-y-1/2 opacity-25"
      >
        <g stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round">
          <path d="M260 560V120" />
          <path d="M260 440L180 360V280" />
          <path d="M260 390L350 300V220" />
          <path d="M260 310L155 205V145" />
          <path d="M260 265L375 150V95" />
          <path d="M260 210L215 165V105" />
          <path d="M260 185L310 135V80" />
          <path d="M210 560L235 480H285L310 560" stroke="#E2C576" strokeWidth="2" />
          <path
            d="M260 220L340 255V330C340 385 305 428 260 445C215 428 180 385 180 330V255L260 220Z"
            stroke="#E2C576"
            strokeWidth="2.2"
            strokeDasharray="6 6"
          />
          <circle cx="180" cy="272" r="5" fill="#E2C576" />
          <circle cx="350" cy="212" r="5" fill="#32A64F" />
          <circle cx="155" cy="138" r="5" fill="#51BFD6" />
          <circle cx="375" cy="88" r="5" fill="#E2C576" />
          <circle cx="215" cy="98" r="4.5" fill="#93C5FD" />
          <circle cx="310" cy="72" r="4.5" fill="#32A64F" />
          <circle cx="260" cy="112" r="6" fill="#FFFFFF" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-32 lg:pt-24">
        {/* Coluna Esquerda: Hierarquia tipográfica inspirada no BRACIS 2026 */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getFadeUpVariants(shouldReduceMotion, 0)}
          className="lg:col-span-7"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy-deep/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-leaf-bright"
            />
            Projeto de Extensão · Segurança de Redes 2026/2
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(3.15rem,7.2vw,5.75rem)] uppercase leading-[0.94] tracking-wide text-cloud"
          >
            Segurança Digital para Todas as Gerações
          </h1>

          <p className="mt-5 max-w-2xl text-[clamp(1.05rem,1.8vw,1.3rem)] font-normal leading-relaxed text-white/95">
            Quatro cartilhas digitais gratuitas em PDF para ajudar crianças, jovens, adultos e
            pessoas idosas a navegar com autonomia, reconhecer golpes e prevenir a engenharia
            social.
          </p>

          {/* Metadados institucionais em dourado (#E2C576 — contraste 6.12:1 a 8.63:1 sobre o azul) */}
          <dl className="mt-7 space-y-1.5 border-l-2 border-gold/70 pl-4 text-gold">
            <div>
              <dt className="sr-only">Instituição realizadora</dt>
              <dd className="text-[clamp(1rem,1.7vw,1.25rem)] font-medium">
                Instituto de Computação · Universidade Federal de Mato Grosso (UFMT)
              </dd>
            </div>
            <div>
              <dt className="sr-only">Localização e formato</dt>
              <dd className="text-[clamp(0.95rem,1.4vw,1.1rem)] font-normal text-gold/95">
                Cuiabá, MT, Brasil · Acesso livre e gratuito em formato PDF
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Coluna Direita: Callout de ação imediata */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getFadeUpVariants(shouldReduceMotion, 0.12)}
          className="lg:col-span-5"
        >
          <div className="rounded-xl border border-white/20 bg-navy-deep/75 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <div className="flex items-center gap-3 text-gold">
              <BookOpen className="h-6 w-6 shrink-0" aria-hidden="true" focusable="false" />
              <span className="text-sm font-bold uppercase tracking-[0.1em]">
                Coleção Completa Disponível
              </span>
            </div>

            <p className="mt-3 text-2xl font-bold leading-snug text-cloud">
              4 guias práticos com linguagem clara, sinais de alerta e passo a passo de proteção.
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-white/90">
              Baixe os PDFs gratuitamente para ler no celular, imprimir ou compartilhar com sua
              família, escola e comunidade.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="#cartilhas"
                aria-label="Explorar as 4 cartilhas digitais de segurança da informação"
                className="focus-dark motion-safe-transform inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-6 py-3.5 text-base font-bold text-cloud shadow-md transition-colors hover:bg-leaf-hover"
              >
                Explorar as 4 Cartilhas
                <ArrowDown className="h-5 w-5" aria-hidden="true" focusable="false" />
              </a>

              <a
                href="#regra-da-pausa"
                aria-label="Conhecer a Regra da Pausa para se proteger contra golpes digitais"
                className="focus-dark inline-flex items-center justify-center gap-2 rounded-md border-2 border-white/60 bg-transparent px-6 py-3 text-sm font-bold text-cloud transition-colors hover:border-white hover:bg-white/15"
              >
                <ShieldAlert className="h-4 w-4" aria-hidden="true" focusable="false" />
                Conhecer a Regra da Pausa
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
