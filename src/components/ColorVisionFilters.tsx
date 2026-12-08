/**
 * Filtros SVG de daltonização (correção/distinção cromática) client-side.
 * Aplicados via `.cvd-scope` (e nunca no <html>/<body>) para preservar `position: fixed`.
 */
export function ColorVisionFilters() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* Protanopia: desloca contraste vermelho-verde para eixo azul/âmbar */}
        <filter id="cvd-protanopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="
              0.70  0.30  0.00  0  0
              0.15  0.85  0.00  0  0
              0.35 -0.35  1.00  0  0
              0.00  0.00  0.00  1  0
            "
          />
        </filter>

        {/* Deuteranopia: amplia separação cromática e luminância verde-vermelho */}
        <filter id="cvd-deuteranopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="
              0.85  0.15  0.00  0  0
              0.25  0.75  0.00  0  0
             -0.20  0.30  0.90  0  0
              0.00  0.00  0.00  1  0
            "
          />
        </filter>

        {/* Tritanopia: compensa confusão azul-amarelo deslocando para ciano-magenta */}
        <filter id="cvd-tritanopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="
              1.00  0.00  0.15  0  0
              0.00  0.88  0.12  0  0
              0.25 -0.25  1.00  0  0
              0.00  0.00  0.00  1  0
            "
          />
        </filter>

        {/* Acromatopsia: escala de cinzas por luminância perceptual com leve reforço */}
        <filter id="cvd-achromatopsia" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="
              0.299 0.587 0.114 0 0
              0.299 0.587 0.114 0 0
              0.299 0.587 0.114 0 0
              0     0     0     1 0
            "
          />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.12" intercept="-0.06" />
            <feFuncG type="linear" slope="1.12" intercept="-0.06" />
            <feFuncB type="linear" slope="1.12" intercept="-0.06" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
