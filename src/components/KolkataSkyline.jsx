export default function KolkataSkyline() {
  const stars = [[80,18],[170,12],[310,8],[480,15],[610,9],[720,22],[150,32],[430,28],[570,6],[740,35]];

  return (
    <svg
      viewBox="0 0 800 220"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', display: 'block', marginBottom: '-4px' }}
      aria-label="Kolkata city skyline illustration"
    >
      {/* Stars */}
      {stars.map(([x, y], i) => (
        <circle
          key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1}
          fill="#FFD700" opacity={0.55}
          className="animate-twinkle"
          style={{ animationDelay: `${i * 0.28}s` }}
        />
      ))}

      {/* Crescent Moon */}
      <circle cx="700" cy="30" r="19" fill="#FFF3CD" opacity="0.88" />
      <circle cx="712" cy="24" r="16" fill="#1A1130" />

      {/* ── Howrah Bridge (left) ── */}
      <rect x="40" y="108" width="16" height="94" fill="#C8962C" opacity="0.85" />
      <rect x="36" y="102" width="24" height="9"  fill="#C8962C" opacity="0.9" />
      <polygon points="48,86 36,102 60,102" fill="#C8962C" opacity="0.9" />
      <rect x="168" y="108" width="16" height="94" fill="#C8962C" opacity="0.85" />
      <rect x="164" y="102" width="24" height="9"  fill="#C8962C" opacity="0.9" />
      <polygon points="176,86 164,102 188,102" fill="#C8962C" opacity="0.9" />
      <path d="M48,98 Q112,54 176,98" fill="none" stroke="#C8962C" strokeWidth="3.5" opacity="0.88" />
      {[60,78,96,124,152].map((x, i) => (
        <line key={i} x1={x} y1={i%2===0?96:88} x2={x} y2={158} stroke="#C8962C" strokeWidth="0.9" opacity="0.45" />
      ))}
      <rect x="32" y="158" width="174" height="7" fill="#C8962C" opacity="0.65" />

      {/* ── Water / Hooghly River ── */}
      <path d="M0 185 Q120,179 240,185 Q360,191 480,185 Q600,179 720,185 Q760,188 800,185" fill="none" stroke="#2A2A6A" strokeWidth="1.8" opacity="0.5" />
      <path d="M0 193 Q200,188 400,193 Q600,198 800,193" fill="none" stroke="#2A2A6A" strokeWidth="1.2" opacity="0.3" />

      {/* ── Trees ── */}
      {[[240,152,11],[268,145,9],[290,150,10],[540,155,9],[568,148,11],[594,152,10]].map(([x,y,rx], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx*1.35} fill="#152A1E" opacity="0.72" />
      ))}
      {[[242,167],[270,165],[292,168],[542,169],[570,165],[596,168]].map(([x,y], i) => (
        <rect key={i} x={x-2} y={y} width={4} height={200-y} fill="#101E14" opacity="0.6" />
      ))}

      {/* ── Victoria Memorial (center) ── */}
      <ellipse cx="400" cy="118" rx="34" ry="42" fill="#261545" stroke="#C8962C" strokeWidth="1.4" opacity="0.9" />
      <ellipse cx="400" cy="122" rx="26" ry="34" fill="#1E1040" opacity="0.85" />
      <path d="M378,118 Q400,80 422,118" fill="none" stroke="#C8962C" strokeWidth="1" opacity="0.35" />
      <ellipse cx="360" cy="143" rx="17" ry="21" fill="#1E1040" stroke="#C8962C" strokeWidth="1" opacity="0.78" />
      <ellipse cx="440" cy="143" rx="17" ry="21" fill="#1E1040" stroke="#C8962C" strokeWidth="1" opacity="0.78" />
      <rect x="348" y="160" width="104" height="34" fill="#180D3C" opacity="0.85" />
      <rect x="368" y="155" width="64"  height="7"  fill="#221448" opacity="0.8" />
      {[356,370,384,400,416,430,444].map((x, i) => (
        <line key={i} x1={x} y1={160} x2={x} y2={194} stroke="#C8962C" strokeWidth="0.7" opacity="0.25" />
      ))}

      {/* ── Temple Spires (right) ── */}
      <polygon points="668,78 658,172 678,172" fill="#1C0E2A" stroke="#C8962C" strokeWidth="1.4" opacity="0.9" />
      {[105,125,148].map((y, i) => (
        <rect key={i} x={654+i} y={y} width={28-i*2} height="4" fill="#C8962C" opacity="0.45" />
      ))}
      <polygon points="644,97 636,168 652,168" fill="#1C0E2A" opacity="0.68" />
      <polygon points="692,102 684,168 700,168" fill="#1C0E2A" opacity="0.68" />

      {/* ── Heritage Tram ── */}
      <rect x="320" y="172" width="80" height="22" rx="3" fill="#E8871A" opacity="0.88" />
      <rect x="326" y="164" width="68" height="10" rx="1" fill="#C8731A" opacity="0.82" />
      {[330,347,364,381].map((x, i) => (
        <rect key={i} x={x} y={176} width="13" height="9" rx="1" fill="#FFD98A" opacity="0.58" />
      ))}
      <circle cx="340" cy="194" r="5" fill="#5C3A14" opacity="0.82" />
      <circle cx="380" cy="194" r="5" fill="#5C3A14" opacity="0.82" />
      <line x1="240" y1="160" x2="510" y2="160" stroke="#777" strokeWidth="0.8" opacity="0.5" />
      <line x1="355" y1="160" x2="355" y2="164" stroke="#777" strokeWidth="1" opacity="0.5" />

      {/* Ground line */}
      <line x1="0" y1="197" x2="800" y2="197" stroke="#C8962C" strokeWidth="0.8" opacity="0.2" />
    </svg>
  );
}
