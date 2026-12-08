import type { Variants, TargetAndTransition } from 'framer-motion';

/**
 * Variantes de entrada suave ao rolar a página.
 * Quando `reduced` é true (prefers-reduced-motion: reduce),
 * toda translação/escala é removida, mantendo apenas opacidade simples.
 */
export function getFadeUpVariants(reduced: boolean | null, delay = 0): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.2, ease: 'linear' },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
}

/**
 * Container com efeito cascata (stagger) para grids e listas.
 * Em modo de movimento reduzido, desativa o atraso em cascata e mantém fade simples.
 */
export function getStaggerContainerVariants(reduced: boolean | null): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.15 },
      },
    };
  }

  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };
}

/**
 * Micro-interação de elevação no hover dos cards das cartilhas.
 * Em modo de movimento reduzido, retorna undefined (sem translateY ou scale).
 */
export function getCardHoverProps(reduced: boolean | null): TargetAndTransition | undefined {
  if (reduced) {
    return undefined;
  }

  return {
    y: -6,
    transition: { duration: 0.22, ease: 'easeOut' },
  };
}

export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;
