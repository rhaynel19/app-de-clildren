import React from 'react';

interface WordIllustrationProps {
  illustrationKey: string;
  size?: number;
  className?: string;
}

const COLOR_MAP: Record<string, { hex: string; border: string }> = {
  'col-rojo': { hex: '#EF4444', border: '#991B1B' },
  'col-azul': { hex: '#3B82F6', border: '#1E40AF' },
  'col-amarillo': { hex: '#FACC15', border: '#A16207' },
  'col-verde': { hex: '#22C55E', border: '#166534' },
  'col-naranja': { hex: '#F97316', border: '#9A3412' },
  'col-morado': { hex: '#8B5CF6', border: '#5B21B6' },
  'col-rosado': { hex: '#EC4899', border: '#9D174D' },
  'col-blanco': { hex: '#FFFFFF', border: '#64748B' },
  'col-negro': { hex: '#1E293B', border: '#0F172A' },
  'col-marron': { hex: '#92400E', border: '#451A03' },
};

const NUMBER_MAP: Record<string, { num: number; color: string }> = {
  'num-uno': { num: 1, color: '#3B82F6' },
  'num-dos': { num: 2, color: '#06B6D4' },
  'num-tres': { num: 3, color: '#10B981' },
  'num-cuatro': { num: 4, color: '#F59E0B' },
  'num-cinco': { num: 5, color: '#EC4899' },
  'num-seis': { num: 6, color: '#8B5CF6' },
  'num-siete': { num: 7, color: '#EF4444' },
  'num-ocho': { num: 8, color: '#0EA5E9' },
  'num-nueve': { num: 9, color: '#22C55E' },
  'num-diez': { num: 10, color: '#F97316' },
};

export const WordIllustration: React.FC<WordIllustrationProps> = ({
  illustrationKey,
  size = 96,
  className = '',
}) => {
  // Colors (10)
  if (illustrationKey in COLOR_MAP) {
    const c = COLOR_MAP[illustrationKey];
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
        <circle cx="50" cy="52" r="32" fill={c.hex} stroke={c.border} strokeWidth="4" />
        <circle cx="32" cy="30" r="8" fill={c.hex} stroke={c.border} strokeWidth="3" />
        <circle cx="72" cy="28" r="6" fill={c.hex} stroke={c.border} strokeWidth="2.5" />
        <ellipse cx="40" cy="42" rx="8" ry="4" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 40 42)" />
      </svg>
    );
  }

  // Numbers (10) with countable visual dots
  if (illustrationKey in NUMBER_MAP) {
    const { num, color } = NUMBER_MAP[illustrationKey];
    const dots = Array.from({ length: num }, (_, i) => {
      const cols = num <= 4 ? num : 5;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const startX = 50 - ((cols - 1) * 14) / 2;
      const y = num <= 5 ? 78 : 74 + row * 12;
      return { cx: startX + col * 14, cy: y };
    });
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
        <rect x="12" y="10" width="76" height="80" rx="20" fill="#F8FAFC" stroke={color} strokeWidth="4" />
        <text
          x="50"
          y="54"
          textAnchor="middle"
          fill={color}
          fontSize="42"
          fontWeight="800"
          fontFamily="Fredoka, Nunito, sans-serif"
        >
          {num}
        </text>
        {dots.map((d, idx) => (
          <circle key={idx} cx={d.cx} cy={d.cy} r="4.5" fill={color} />
        ))}
      </svg>
    );
  }

  const renderShape = () => {
    switch (illustrationKey) {
      // --- EMOTIONS & AVATARS ---
      case 'emo-alegria':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#FDE047" stroke="#1E293B" strokeWidth="3.5" />
            <circle cx="37" cy="43" r="4.5" fill="#1E293B" />
            <circle cx="63" cy="43" r="4.5" fill="#1E293B" />
            <circle cx="29" cy="54" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="71" cy="54" r="5" fill="#FB7185" opacity="0.6" />
            <path d="M34 57 Q50 74 66 57 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'emo-tristeza':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#93C5FD" stroke="#1E293B" strokeWidth="3.5" />
            <circle cx="37" cy="44" r="4.5" fill="#1E293B" />
            <circle cx="63" cy="44" r="4.5" fill="#1E293B" />
            <path d="M37 49 Q34 57 37 60 Q40 57 37 49 Z" fill="#2563EB" />
            <path d="M38 68 Q50 58 62 68" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'emo-enojo':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#FCA5A5" stroke="#1E293B" strokeWidth="3.5" />
            <path d="M30 37 L43 43" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M70 37 L57 43" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="38" cy="47" r="4" fill="#1E293B" />
            <circle cx="62" cy="47" r="4" fill="#1E293B" />
            <path d="M38 66 Q50 59 62 66" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'emo-miedo':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#DDD6FE" stroke="#1E293B" strokeWidth="3.5" />
            <circle cx="37" cy="44" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="63" cy="44" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="37" cy="44" r="2.5" fill="#1E293B" />
            <circle cx="63" cy="44" r="2.5" fill="#1E293B" />
            <ellipse cx="50" cy="64" rx="7" ry="9" fill="#1E293B" />
          </>
        );
      case 'emo-sorpresa':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#A7F3D0" stroke="#1E293B" strokeWidth="3.5" />
            <path d="M32 33 Q37 28 42 33" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M58 33 Q63 28 68 33" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="37" cy="45" r="5" fill="#1E293B" />
            <circle cx="63" cy="45" r="5" fill="#1E293B" />
            <circle cx="50" cy="65" r="8" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
          </>
        );

      // --- ANIMALES (12) ---
      case 'ani-perro':
      case 'trina-explorer':
        return (
          <>
            <ellipse cx="26" cy="48" rx="10" ry="18" fill="#B45309" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="74" cy="48" rx="10" ry="18" fill="#B45309" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="52" r="26" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
            <circle cx="40" cy="46" r="4" fill="#1E293B" />
            <circle cx="60" cy="46" r="4" fill="#1E293B" />
            <ellipse cx="50" cy="56" rx="6" ry="4.5" fill="#1E293B" />
            <path d="M44 64 Q50 70 56 64" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'ani-gato':
        return (
          <>
            <polygon points="24,42 30,18 45,32" fill="#FDA4AF" stroke="#1E293B" strokeWidth="3" />
            <polygon points="76,42 70,18 55,32" fill="#FDA4AF" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="54" r="26" fill="#FFE4E6" stroke="#1E293B" strokeWidth="3" />
            <circle cx="40" cy="50" r="4" fill="#1E293B" />
            <circle cx="60" cy="50" r="4" fill="#1E293B" />
            <polygon points="46,56 54,56 50,61" fill="#F43F5E" />
            <path d="M18 54 L32 56 M18 62 L32 60 M82 54 L68 56 M82 62 L68 60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'ani-vaca':
        return (
          <>
            <path d="M28 30 Q22 18 34 22" fill="none" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
            <path d="M72 30 Q78 18 66 22" fill="none" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="27" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <circle cx="38" cy="36" r="7" fill="#1E293B" />
            <circle cx="41" cy="48" r="3.5" fill="#1E293B" />
            <circle cx="59" cy="48" r="3.5" fill="#1E293B" />
            <ellipse cx="50" cy="64" rx="18" ry="12" fill="#FBCFE8" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="43" cy="63" r="2.5" fill="#9D174D" />
            <circle cx="57" cy="63" r="2.5" fill="#9D174D" />
          </>
        );
      case 'ani-pajaro':
      case 'sky-bird':
        return (
          <>
            <ellipse cx="48" cy="55" rx="25" ry="20" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
            <circle cx="65" cy="38" r="15" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
            <polygon points="78,36 92,41 78,45" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="69" cy="35" r="3.5" fill="#1E293B" />
            <path d="M36 52 Q50 42 54 58 Q40 62 36 52 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'ani-pez':
        return (
          <>
            <polygon points="16,34 34,50 16,66" fill="#06B6D4" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="54" cy="50" rx="28" ry="20" fill="#22D3EE" stroke="#1E293B" strokeWidth="3" />
            <circle cx="68" cy="45" r="4" fill="#1E293B" />
            <path d="M50 38 Q56 50 50 62" fill="none" stroke="#0E7490" strokeWidth="3" />
            <circle cx="88" cy="34" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          </>
        );
      case 'ani-leon':
      case 'sunny-lion':
        return (
          <>
            <circle cx="50" cy="50" r="34" fill="#D97706" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="52" r="22" fill="#FCD34D" stroke="#1E293B" strokeWidth="3" />
            <circle cx="42" cy="48" r="3.5" fill="#1E293B" />
            <circle cx="58" cy="48" r="3.5" fill="#1E293B" />
            <polygon points="46,55 54,55 50,60" fill="#92400E" />
            <path d="M44 63 Q50 68 56 63" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'ani-elefante':
        return (
          <>
            <ellipse cx="24" cy="48" rx="14" ry="20" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="76" cy="48" rx="14" ry="20" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="48" r="22" fill="#CBD5E1" stroke="#1E293B" strokeWidth="3" />
            <path d="M46 56 Q46 80 60 76" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
            <circle cx="42" cy="44" r="3.5" fill="#1E293B" />
            <circle cx="58" cy="44" r="3.5" fill="#1E293B" />
          </>
        );
      case 'ani-tortuga':
        return (
          <>
            <circle cx="76" cy="54" r="10" fill="#4ADE80" stroke="#1E293B" strokeWidth="3" />
            <path d="M20 62 C20 30, 68 30, 68 62 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="3" />
            <rect x="26" y="62" width="10" height="12" rx="4" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="52" y="62" width="10" height="12" rx="4" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="79" cy="51" r="2.5" fill="#1E293B" />
          </>
        );
      case 'ani-mariposa':
        return (
          <>
            <ellipse cx="33" cy="40" rx="18" ry="15" fill="#C084FC" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="67" cy="40" rx="18" ry="15" fill="#C084FC" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="36" cy="64" rx="14" ry="12" fill="#F472B6" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="64" cy="64" rx="14" ry="12" fill="#F472B6" stroke="#1E293B" strokeWidth="3" />
            <rect x="46" y="28" width="8" height="46" rx="4" fill="#1E293B" />
          </>
        );
      case 'ani-mono':
        return (
          <>
            <circle cx="24" cy="48" r="10" fill="#B45309" stroke="#1E293B" strokeWidth="3" />
            <circle cx="76" cy="48" r="10" fill="#B45309" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="50" r="24" fill="#92400E" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="50" cy="57" rx="16" ry="12" fill="#FDE68A" />
            <circle cx="42" cy="44" r="3.5" fill="#1E293B" />
            <circle cx="58" cy="44" r="3.5" fill="#1E293B" />
            <path d="M42 60 Q50 67 58 60" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'ani-rana':
        return (
          <>
            <circle cx="36" cy="34" r="10" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
            <circle cx="64" cy="34" r="10" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="50" cy="58" rx="28" ry="20" fill="#4ADE80" stroke="#1E293B" strokeWidth="3" />
            <circle cx="36" cy="34" r="4" fill="#1E293B" />
            <circle cx="64" cy="34" r="4" fill="#1E293B" />
            <path d="M36 60 Q50 70 64 60" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'ani-conejo':
      case 'star-bunny':
        return (
          <>
            <ellipse cx="38" cy="28" rx="7" ry="18" fill="#FBCFE8" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="62" cy="28" rx="7" ry="18" fill="#FBCFE8" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="58" r="24" fill="#FFF1F2" stroke="#1E293B" strokeWidth="3" />
            <circle cx="41" cy="54" r="3.5" fill="#1E293B" />
            <circle cx="59" cy="54" r="3.5" fill="#1E293B" />
            <circle cx="50" cy="60" r="3.5" fill="#EC4899" />
          </>
        );

      // --- ALIMENTOS (12) ---
      case 'ali-manzana':
        return (
          <>
            <path d="M50 24 Q58 14 66 20 Q58 28 50 24 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" />
            <path d="M50 30 C32 24, 20 40, 24 60 C27 78, 42 84, 50 78 C58 84, 73 78, 76 60 C80 40, 68 24, 50 30 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <path d="M50 28 L50 18" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ali-platano':
        return (
          <path d="M26 70 C40 84, 76 64, 78 26 C66 28, 60 54, 26 70 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
        );
      case 'ali-leche':
        return (
          <>
            <polygon points="30,28 70,28 64,84 36,84" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <polygon points="33,46 67,46 64,84 36,84" fill="#E0F2FE" />
            <path d="M30 28 L70 28" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'ali-pan':
        return (
          <>
            <path d="M20 56 C20 34, 80 34, 80 56 L78 72 L22 72 Z" fill="#F59E0B" stroke="#1E293B" strokeWidth="3" />
            <path d="M36 44 L44 52 M52 42 L60 50" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'ali-agua':
        return (
          <path d="M50 16 C32 42, 24 56, 24 66 A26 26 0 0 0 76 66 C76 56, 68 42, 50 16 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
        );
      case 'ali-mango':
        return (
          <>
            <path d="M52 22 C74 20, 80 48, 64 72 C50 86, 26 76, 26 54 C26 36, 38 24, 52 22 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="3" />
            <path d="M52 22 Q64 12 72 18" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ali-arroz':
        return (
          <>
            <path d="M26 52 C28 32, 72 32, 74 52 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <path d="M20 52 L80 52 C78 76, 64 82, 50 82 C36 82, 22 76, 20 52 Z" fill="#F97316" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'ali-huevo':
        return (
          <path d="M50 18 C32 18, 24 44, 24 60 C24 76, 36 84, 50 84 C64 84, 76 76, 76 60 C76 44, 68 18, 50 18 Z" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3" />
        );
      case 'ali-queso':
        return (
          <>
            <polygon points="18,68 82,68 74,30 22,48" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
            <circle cx="44" cy="56" r="5" fill="#CA8A04" />
            <circle cx="64" cy="52" r="4" fill="#CA8A04" />
          </>
        );
      case 'ali-fresa':
        return (
          <>
            <path d="M30 34 C30 28, 70 28, 70 34 C72 58, 58 80, 50 82 C42 80, 28 58, 30 34 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="3" />
            <path d="M34 30 L50 22 L66 30 L50 36 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="44" cy="48" r="2" fill="#FDE047" />
            <circle cx="56" cy="54" r="2" fill="#FDE047" />
            <circle cx="48" cy="64" r="2" fill="#FDE047" />
          </>
        );
      case 'ali-zanahoria':
        return (
          <>
            <path d="M40 28 L50 14 L60 28" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
            <polygon points="34,30 66,30 50,86" fill="#F97316" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          </>
        );
      case 'ali-sopa':
        return (
          <>
            <path d="M20 48 L80 48 C78 76, 64 82, 50 82 C36 82, 22 76, 20 48 Z" fill="#F59E0B" stroke="#1E293B" strokeWidth="3" />
            <path d="M36 34 Q40 24 36 18 M50 34 Q54 24 50 18 M64 34 Q68 24 64 18" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </>
        );

      // --- PARTES DEL CUERPO (11) ---
      case 'cue-cabeza':
        return (
          <>
            <circle cx="50" cy="52" r="28" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
            <path d="M24 44 C26 20, 74 20, 76 44" fill="#78350F" stroke="#1E293B" strokeWidth="3" />
            <circle cx="40" cy="52" r="3.5" fill="#1E293B" />
            <circle cx="60" cy="52" r="3.5" fill="#1E293B" />
            <path d="M42 64 Q50 70 58 64" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'cue-ojos':
        return (
          <>
            <ellipse cx="34" cy="50" rx="14" ry="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="66" cy="50" rx="14" ry="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <circle cx="34" cy="50" r="6" fill="#2563EB" />
            <circle cx="66" cy="50" r="6" fill="#2563EB" />
            <circle cx="34" cy="50" r="3" fill="#1E293B" />
            <circle cx="66" cy="50" r="3" fill="#1E293B" />
          </>
        );
      case 'cue-nariz':
        return (
          <path d="M46 24 L40 62 C38 72, 62 72, 60 62 L54 24" fill="#FDBA74" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        );
      case 'cue-boca':
        return (
          <>
            <path d="M22 46 Q50 34 78 46 Q74 72 50 72 Q26 72 22 46 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="3" />
            <path d="M32 50 Q50 56 68 50" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'cue-orejas':
        return (
          <>
            <path d="M32 30 C16 30, 18 72, 34 70 C40 68, 38 56, 32 54" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
            <path d="M68 30 C84 30, 82 72, 66 70 C60 68, 62 56, 68 54" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'cue-manos':
        return (
          <>
            <rect x="32" y="44" width="36" height="36" rx="14" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
            <line x1="36" y1="44" x2="34" y2="24" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <line x1="46" y1="42" x2="46" y2="18" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <line x1="56" y1="42" x2="57" y2="20" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <line x1="65" y1="46" x2="68" y2="28" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          </>
        );
      case 'cue-pies':
        return (
          <>
            <ellipse cx="36" cy="54" rx="12" ry="22" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="64" cy="54" rx="12" ry="22" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'cue-brazos':
        return (
          <path d="M22 64 C28 32, 72 32, 78 64" fill="none" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
        );
      case 'cue-piernas':
        return (
          <>
            <rect x="32" y="22" width="12" height="54" rx="6" fill="#6366F1" stroke="#1E293B" strokeWidth="3" />
            <rect x="56" y="22" width="12" height="54" rx="6" fill="#6366F1" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'cue-barriga':
        return (
          <>
            <circle cx="50" cy="54" r="28" fill="#14B8A6" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="56" r="14" fill="#99F6E4" />
          </>
        );
      case 'cue-corazon':
        return (
          <path
            d="M50 82 C20 62, 16 38, 30 26 C40 18, 50 28, 50 32 C50 28, 60 18, 70 26 C84 38, 80 62, 50 82 Z"
            fill="#F43F5E"
            stroke="#1E293B"
            strokeWidth="3"
          />
        );

      // --- FAMILIA (10) ---
      case 'fam-mama':
      case 'fam-hermana':
      case 'fam-tia':
      case 'fam-abuela':
        return (
          <>
            <circle cx="50" cy="48" r="26" fill={illustrationKey === 'fam-abuela' ? '#E2E8F0' : '#78350F'} stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="52" r="20" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
            <circle cx="43" cy="50" r="3" fill="#1E293B" />
            <circle cx="57" cy="50" r="3" fill="#1E293B" />
            <path d="M43 60 Q50 66 57 60" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'fam-papa':
      case 'fam-hermano':
      case 'fam-tio':
      case 'fam-abuelo':
        return (
          <>
            <circle cx="50" cy="50" r="24" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
            <path d="M26 44 C28 24, 72 24, 74 44" fill={illustrationKey === 'fam-abuelo' ? '#CBD5E1' : '#1E293B'} />
            <circle cx="42" cy="50" r="3.5" fill="#1E293B" />
            <circle cx="58" cy="50" r="3.5" fill="#1E293B" />
            <path d="M42 62 Q50 68 58 62" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'fam-bebe':
        return (
          <>
            <circle cx="50" cy="54" r="22" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
            <path d="M48 32 Q54 24 58 32" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <circle cx="42" cy="52" r="3" fill="#1E293B" />
            <circle cx="58" cy="52" r="3" fill="#1E293B" />
            <circle cx="50" cy="64" r="5" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
          </>
        );
      case 'fam-familia':
        return (
          <>
            <circle cx="34" cy="46" r="14" fill="#EC4899" stroke="#1E293B" strokeWidth="3" />
            <circle cx="66" cy="46" r="14" fill="#3B82F6" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="62" r="12" fill="#F59E0B" stroke="#1E293B" strokeWidth="3" />
          </>
        );

      // --- OBJETOS COTIDIANOS (12) ---
      case 'obj-casa':
        return (
          <>
            <polygon points="18,48 50,20 82,48" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <rect x="26" y="48" width="48" height="34" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3" />
            <rect x="43" y="58" width="14" height="24" fill="#B45309" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'obj-mesa':
        return (
          <>
            <rect x="18" y="38" width="64" height="12" rx="4" fill="#D97706" stroke="#1E293B" strokeWidth="3" />
            <rect x="24" y="50" width="8" height="30" fill="#B45309" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="68" y="50" width="8" height="30" fill="#B45309" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'obj-silla':
        return (
          <>
            <rect x="30" y="22" width="10" height="34" fill="#06B6D4" stroke="#1E293B" strokeWidth="3" />
            <rect x="30" y="48" width="40" height="10" rx="3" fill="#06B6D4" stroke="#1E293B" strokeWidth="3" />
            <rect x="32" y="58" width="8" height="22" fill="#0E7490" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="60" y="58" width="8" height="22" fill="#0E7490" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'obj-cama':
        return (
          <>
            <rect x="16" y="50" width="68" height="22" rx="4" fill="#8B5CF6" stroke="#1E293B" strokeWidth="3" />
            <rect x="16" y="34" width="10" height="44" rx="3" fill="#6D28D9" stroke="#1E293B" strokeWidth="3" />
            <rect x="28" y="42" width="18" height="10" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          </>
        );
      case 'obj-libro':
        return (
          <>
            <rect x="22" y="22" width="28" height="56" rx="4" fill="#60A5FA" stroke="#1E293B" strokeWidth="3" />
            <rect x="50" y="22" width="28" height="56" rx="4" fill="#93C5FD" stroke="#1E293B" strokeWidth="3" />
            <line x1="28" y1="36" x2="44" y2="36" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <line x1="56" y1="36" x2="72" y2="36" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'obj-pelota':
        return (
          <>
            <circle cx="50" cy="50" r="30" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <path d="M24 36 Q50 54 76 36" fill="none" stroke="#FDE047" strokeWidth="6" />
            <path d="M24 64 Q50 46 76 64" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          </>
        );
      case 'obj-lapiz':
        return (
          <>
            <rect x="40" y="24" width="20" height="48" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
            <polygon points="40,72 60,72 50,88" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
            <rect x="40" y="16" width="20" height="10" rx="3" fill="#FB7185" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'obj-vaso':
        return (
          <polygon points="32,24 68,24 62,80 38,80" fill="#BAE6FD" stroke="#1E293B" strokeWidth="3" />
        );
      case 'obj-cuchara':
        return (
          <>
            <ellipse cx="50" cy="34" rx="14" ry="18" fill="#CBD5E1" stroke="#1E293B" strokeWidth="3" />
            <rect x="46" y="52" width="8" height="32" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'obj-reloj':
        return (
          <>
            <circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="6" />
            <line x1="50" y1="50" x2="50" y2="30" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <line x1="50" y1="50" x2="66" y2="54" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'obj-zapato':
        return (
          <path d="M22 68 L78 68 C82 54, 62 50, 52 46 L46 32 L24 34 Z" fill="#EC4899" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
        );
      case 'obj-mochila':
        return (
          <>
            <path d="M38 24 C38 14, 62 14, 62 24" fill="none" stroke="#1E293B" strokeWidth="4" />
            <rect x="26" y="26" width="48" height="54" rx="14" fill="#FF7A2F" stroke="#1E293B" strokeWidth="3" />
            <rect x="34" y="50" width="32" height="22" rx="6" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );

      // --- TRANSPORTES (11) ---
      case 'tra-carro':
        return (
          <>
            <path d="M20 56 L28 36 L68 36 L78 56 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <rect x="14" y="52" width="72" height="18" rx="6" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <circle cx="32" cy="72" r="9" fill="#1E293B" />
            <circle cx="68" cy="72" r="9" fill="#1E293B" />
          </>
        );
      case 'tra-autobus':
        return (
          <>
            <rect x="14" y="30" width="72" height="40" rx="8" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
            <rect x="22" y="36" width="16" height="14" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
            <rect x="42" y="36" width="16" height="14" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
            <rect x="62" y="36" width="16" height="14" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
            <circle cx="30" cy="72" r="8" fill="#1E293B" />
            <circle cx="70" cy="72" r="8" fill="#1E293B" />
          </>
        );
      case 'tra-avion':
        return (
          <>
            <ellipse cx="50" cy="50" rx="34" ry="12" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
            <polygon points="44,42 58,20 64,42" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
            <polygon points="44,58 58,80 64,58" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'tra-barco':
        return (
          <>
            <polygon points="48,18 48,54 74,48" fill="#FBBF24" stroke="#1E293B" strokeWidth="3" />
            <polygon points="16,56 84,56 72,78 28,78" fill="#3B82F6" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'tra-bicicleta':
        return (
          <>
            <circle cx="28" cy="64" r="14" fill="none" stroke="#1E293B" strokeWidth="4" />
            <circle cx="72" cy="64" r="14" fill="none" stroke="#1E293B" strokeWidth="4" />
            <path d="M28 64 L48 44 L64 44 L72 64 M48 44 L54 64 L28 64" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinejoin="round" />
          </>
        );
      case 'tra-tren':
        return (
          <>
            <rect x="20" y="34" width="56" height="34" rx="6" fill="#8B5CF6" stroke="#1E293B" strokeWidth="3" />
            <rect x="60" y="20" width="12" height="14" fill="#6D28D9" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="34" cy="70" r="8" fill="#1E293B" />
            <circle cx="62" cy="70" r="8" fill="#1E293B" />
          </>
        );
      case 'tra-helicoptero':
        return (
          <>
            <line x1="20" y1="26" x2="80" y2="26" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
            <line x1="50" y1="26" x2="50" y2="40" stroke="#1E293B" strokeWidth="4" />
            <ellipse cx="52" cy="54" rx="26" ry="16" fill="#06B6D4" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'tra-camion':
        return (
          <>
            <rect x="14" y="32" width="46" height="36" rx="4" fill="#F97316" stroke="#1E293B" strokeWidth="3" />
            <rect x="60" y="42" width="24" height="26" rx="4" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
            <circle cx="30" cy="72" r="8" fill="#1E293B" />
            <circle cx="72" cy="72" r="8" fill="#1E293B" />
          </>
        );
      case 'tra-motocicleta':
        return (
          <>
            <circle cx="28" cy="66" r="12" fill="none" stroke="#1E293B" strokeWidth="4" />
            <circle cx="72" cy="66" r="12" fill="none" stroke="#1E293B" strokeWidth="4" />
            <path d="M28 66 L48 48 L70 42 L72 66" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          </>
        );
      case 'tra-cohete':
        return (
          <>
            <path d="M50 14 C66 30, 66 56, 60 72 L40 72 C34 56, 34 30, 50 14 Z" fill="#EC4899" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="44" r="8" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
            <polygon points="42,72 58,72 50,88" fill="#F97316" />
          </>
        );
      case 'tra-ambulancia':
        return (
          <>
            <rect x="16" y="34" width="68" height="36" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <rect x="34" y="42" width="6" height="20" fill="#EF4444" />
            <rect x="27" y="49" width="20" height="6" fill="#EF4444" />
            <circle cx="32" cy="72" r="8" fill="#1E293B" />
            <circle cx="68" cy="72" r="8" fill="#1E293B" />
          </>
        );

      // --- NATURALEZA (12) ---
      case 'nat-sol':
        return (
          <>
            <circle cx="50" cy="50" r="22" fill="#FACC15" stroke="#EA580C" strokeWidth="3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="50"
                y1="18"
                x2="50"
                y2="10"
                stroke="#F59E0B"
                strokeWidth="4.5"
                strokeLinecap="round"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
          </>
        );
      case 'nat-luna':
        return (
          <path d="M58 20 A30 30 0 1 0 80 68 A22 22 0 1 1 58 20 Z" fill="#FDE047" stroke="#4F46E5" strokeWidth="3" />
        );
      case 'nat-estrella':
        return (
          <polygon
            points="50,14 60,38 86,38 65,54 73,80 50,64 27,80 35,54 14,38 40,38"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        );
      case 'nat-nube':
        return (
          <path
            d="M28 66 C18 66, 16 50, 26 46 C26 32, 44 26, 56 34 C66 28, 82 36, 80 50 C88 54, 84 66, 74 66 Z"
            fill="#E0F2FE"
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
        );
      case 'nat-lluvia':
        return (
          <>
            <path d="M26 50 C18 50, 18 36, 28 34 C30 22, 48 18, 58 26 C68 22, 82 30, 78 44 C82 48, 78 50, 70 50 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" />
            <line x1="34" y1="60" x2="30" y2="76" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
            <line x1="50" y1="60" x2="46" y2="76" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
            <line x1="66" y1="60" x2="62" y2="76" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'nat-arbol':
        return (
          <>
            <rect x="43" y="54" width="14" height="28" fill="#92400E" stroke="#1E293B" strokeWidth="3" />
            <circle cx="50" cy="40" r="24" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'nat-flor':
        return (
          <>
            <line x1="50" y1="54" x2="50" y2="86" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle
                key={deg}
                cx="50"
                cy="24"
                r="10"
                fill="#F472B6"
                stroke="#1E293B"
                strokeWidth="2"
                transform={`rotate(${deg} 50 40)`}
              />
            ))}
            <circle cx="50" cy="40" r="10" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          </>
        );
      case 'nat-mar':
        return (
          <>
            <path d="M12 52 Q26 38 40 52 T68 52 T88 52 L88 80 L12 80 Z" fill="#0EA5E9" stroke="#1E293B" strokeWidth="3" />
            <path d="M18 66 Q32 56 46 66 T78 66" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'nat-rio':
        return (
          <path d="M40 16 C20 34, 70 50, 34 84 L62 84 C88 52, 42 36, 58 16 Z" fill="#22D3EE" stroke="#1E293B" strokeWidth="3" />
        );
      case 'nat-montana':
        return (
          <>
            <polygon points="14,78 46,24 78,78" fill="#10B981" stroke="#1E293B" strokeWidth="3" />
            <polygon points="44,78 68,36 90,78" fill="#059669" stroke="#1E293B" strokeWidth="3" />
          </>
        );
      case 'nat-arcoiris':
        return (
          <>
            <path d="M16 70 A34 34 0 0 1 84 70" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
            <path d="M22 70 A28 28 0 0 1 78 70" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
            <path d="M28 70 A22 22 0 0 1 72 70" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
            <path d="M34 70 A16 16 0 0 1 66 70" fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
          </>
        );
      case 'nat-tierra':
        return (
          <>
            <circle cx="50" cy="50" r="32" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
            <path d="M30 34 C40 28, 52 38, 46 50 C40 58, 28 54, 30 34 Z" fill="#22C55E" />
            <path d="M56 44 C68 42, 74 58, 62 70 C54 68, 52 54, 56 44 Z" fill="#22C55E" />
          </>
        );

      default:
        return (
          <circle cx="50" cy="50" r="30" fill="#FDE047" stroke="#1E293B" strokeWidth="3" />
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      {renderShape()}
    </svg>
  );
};
