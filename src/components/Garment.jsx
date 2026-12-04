// Placeholder vector garments. Set "image" in products.json to a transparent PNG/WebP path to replace them.
export const PATHS = {
  tee: 'M30 18 L70 18 Q72 28 84 30 L98 46 L86 60 L76 52 L76 112 L24 112 L24 52 L14 60 L2 46 L16 30 Q28 28 30 18 Z',
  hoodie: 'M32 22 Q50 -6 68 22 L86 30 L100 52 L88 64 L78 56 L78 114 L22 114 L22 56 L12 64 L0 52 L14 30 Z',
  shirt: 'M34 14 L66 14 L84 26 L98 50 L86 62 L76 54 L76 116 L24 116 L24 54 L14 62 L2 50 L16 26 Z',
  sweatshirt: 'M30 16 Q50 8 70 16 L86 28 L100 58 L88 66 L78 58 L78 110 L22 110 L22 58 L12 66 L0 58 L14 28 Z',
  jacket: 'M30 14 L70 14 L88 26 L102 70 L90 74 L80 52 L80 118 L20 118 L20 52 L10 74 L-2 70 L12 26 Z',
  trouser: 'M22 10 L78 10 L84 118 L56 118 L50 58 L44 118 L16 118 Z',
};

export default function Garment({ shape = 'tee', color = '#e11d74', src, alt = '', className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={`object-contain ${className}`} />;
  }

  const d = PATHS[shape] ?? PATHS.tee;

  return (
    <svg viewBox="-4 -4 108 128" className={className} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path d={d} fill={color} stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" strokeLinejoin="round" />
      {shape === 'jacket' && <path d="M50 14 L50 116" stroke="rgba(0,0,0,0.35)" strokeWidth="1.5" />}
      {(shape === 'hoodie' || shape === 'sweatshirt') && (
        <path d="M36 52 Q50 62 64 52" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      )}
      {shape === 'trouser' && <path d="M50 10 L50 58" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" />}
    </svg>
  );
}
