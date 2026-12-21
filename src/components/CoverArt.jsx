const PALETTES = {
  Design: { bg: '#efe4d7', a: '#c25934', b: '#264653', c: '#e2a47a' },
  Engineering: { bg: '#dde7e4', a: '#1f4e46', b: '#c25934', c: '#7aa59b' },
  Performance: { bg: '#e4e7f0', a: '#2e4374', b: '#d48c46', c: '#8da1cc' },
  CSS: { bg: '#ebe3ec', a: '#6a4470', b: '#c25934', c: '#b494b8' },
  Accessibility: { bg: '#e1ebe1', a: '#2d6042', b: '#d99a3c', c: '#84b392' },
};

export function CoverArt({ category, variant, title }) {
  const palette = PALETTES[category] ?? PALETTES.Design;

  return (
    <div className="cover-art" style={{ backgroundColor: palette.bg }} aria-hidden="true">
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="presentation">
        <title>{title}</title>
        {variant === 'editorial-arch' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <circle cx="315" cy="68" r="54" fill={palette.c} opacity="0.65" />
            <path d="M60 220V116a76 76 0 0 1 152 0v104z" fill={palette.b} />
            <path d="M136 220v-70a44 44 0 0 1 88 0v70z" fill={palette.a} />
            <rect x="256" y="138" width="96" height="82" rx="4" fill={palette.b} opacity="0.16" />
            <line x1="256" y1="162" x2="352" y2="162" stroke={palette.b} strokeWidth="2" opacity="0.35" />
            <line x1="256" y1="184" x2="328" y2="184" stroke={palette.b} strokeWidth="2" opacity="0.35" />
          </>
        )}
        {variant === 'concentric-grid' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            {[48, 86, 124, 162].map((r, i) => (
              <circle
                key={r}
                cx="200"
                cy="110"
                r={r}
                fill="none"
                stroke={i % 2 === 0 ? palette.a : palette.c}
                strokeWidth={i === 0 ? 18 : 2}
                opacity={i === 0 ? 0.9 : 0.65}
              />
            ))}
            <circle cx="200" cy="110" r="18" fill={palette.b} />
            <line x1="0" y1="110" x2="400" y2="110" stroke={palette.a} strokeWidth="1" opacity="0.22" />
            <line x1="200" y1="0" x2="200" y2="220" stroke={palette.a} strokeWidth="1" opacity="0.22" />
          </>
        )}
        {variant === 'wave-strata' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <path d="M0 95 Q100 40 200 95 T400 80 V220 H0 Z" fill={palette.c} opacity="0.55" />
            <path d="M0 135 Q110 85 215 135 T400 120 V220 H0 Z" fill={palette.a} opacity="0.82" />
            <path d="M0 175 Q95 140 200 175 T400 165 V220 H0 Z" fill={palette.b} opacity="0.88" />
            <circle cx="312" cy="54" r="22" fill={palette.b} opacity="0.9" />
          </>
        )}
        {variant === 'bauhaus-blocks' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <rect x="44" y="34" width="110" height="152" fill={palette.a} />
            <rect x="174" y="34" width="182" height="68" fill={palette.c} />
            <rect x="174" y="120" width="84" height="66" fill={palette.b} />
            <circle cx="314" cy="153" r="33" fill={palette.a} opacity="0.72" />
            <circle cx="99" cy="110" r="28" fill={palette.bg} />
          </>
        )}
        {variant === 'orbital-rings' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <ellipse cx="200" cy="110" rx="142" ry="56" fill="none" stroke={palette.a} strokeWidth="2.5" opacity="0.65" transform="rotate(-14 200 110)" />
            <ellipse cx="200" cy="110" rx="108" ry="42" fill="none" stroke={palette.b} strokeWidth="2" opacity="0.55" transform="rotate(24 200 110)" />
            <circle cx="200" cy="110" r="34" fill={palette.a} />
            <circle cx="318" cy="70" r="14" fill={palette.b} />
            <circle cx="92" cy="148" r="10" fill={palette.c} />
          </>
        )}
        {variant === 'prism-lines' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <polygon points="80,192 200,32 320,192" fill={palette.c} opacity="0.55" />
            <polygon points="135,192 200,66 265,192" fill={palette.b} opacity="0.88" />
            <line x1="20" y1="68" x2="380" y2="148" stroke={palette.a} strokeWidth="3" />
            <line x1="20" y1="158" x2="380" y2="76" stroke={palette.a} strokeWidth="1.5" opacity="0.5" />
            <circle cx="200" cy="140" r="16" fill={palette.bg} />
          </>
        )}
        {variant === 'ledger-bars' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={46 + i * 54}
                y={192 - (i % 3 === 0 ? 128 : i % 2 === 0 ? 84 : 154)}
                width="34"
                height={i % 3 === 0 ? 128 : i % 2 === 0 ? 84 : 154}
                rx="3"
                fill={i % 3 === 0 ? palette.a : i % 2 === 0 ? palette.c : palette.b}
                opacity={i % 2 === 0 ? 0.8 : 0.92}
              />
            ))}
          </>
        )}
        {variant === 'crescent-horizon' && (
          <>
            <rect width="400" height="220" fill={palette.bg} />
            <rect x="0" y="136" width="400" height="84" fill={palette.a} opacity="0.88" />
            <circle cx="200" cy="118" r="56" fill={palette.b} />
            <circle cx="226" cy="100" r="46" fill={palette.bg} />
            <line x1="56" y1="164" x2="344" y2="164" stroke={palette.c} strokeWidth="2.5" opacity="0.7" />
            <line x1="112" y1="184" x2="288" y2="184" stroke={palette.bg} strokeWidth="1.5" opacity="0.5" />
          </>
        )}
      </svg>
    </div>
  );
}
