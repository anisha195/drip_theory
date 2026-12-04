import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Swatch({ hex, label, active, onSelect, onPreview }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = () => {
    setRipples((r) => [...r, Date.now()]);
    onSelect();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => onPreview(true)}
      onMouseLeave={() => onPreview(false)}
      onFocus={() => onPreview(true)}
      onBlur={() => onPreview(false)}
      aria-pressed={active}
      aria-label={`${label} colour`}
      title={label}
      className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full transition-transform hover:scale-110 ${
        active ? 'ring-2 ring-fg ring-offset-2 ring-offset-bg' : 'ring-1 ring-fg/20'
      }`}
      style={{ backgroundColor: hex }}
    >
      <AnimatePresence>
        {ripples.map((id) => (
          <motion.span
            key={id}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            onAnimationComplete={() => setRipples((r) => r.filter((t) => t !== id))}
            className="pointer-events-none absolute inset-0 m-auto h-full w-full rounded-full bg-white/70"
          />
        ))}
      </AnimatePresence>
    </button>
  );
}
