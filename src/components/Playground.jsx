import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, animate, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ShoppingBag, Check } from 'lucide-react';
import Garment from './Garment.jsx';
import Swatch from './Swatch.jsx';

const CARD_W = 280;
const GAP = 48;
const STEP = CARD_W + GAP;

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

function GarmentCard({ product, color, isSelected, index, reduce, onSelect }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const dur = product.float?.duration ?? 5;
  const dist = product.float?.distance ?? 14;

  const handleMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.li
      className="relative flex h-full flex-none list-none items-center justify-center"
      style={{ width: CARD_W }}
      animate={{ scale: isSelected ? 1.12 : 0.82, opacity: isSelected ? 1 : 0.55 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
    >
      <motion.div
        animate={reduce ? {} : { y: [0, -dist, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
        className="flex h-full w-full items-center justify-center"
      >
        <motion.button
          type="button"
          onClick={() => onSelect(product.id)}
          onMouseMove={handleMove}
          onMouseLeave={reset}
          whileHover={reduce ? {} : { scale: 1.08, y: -8 }}
          whileTap={{ scale: 0.96 }}
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 800 }}
          aria-pressed={isSelected}
          aria-label={`${product.name}, ${product.category}, ${formatINR(product.price)}`}
          className="relative aspect-[4/5] w-[85%] rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent"
        >
          <Garment shape={product.shape} src={product.image} alt={product.name} color={color} className={`h-full w-full ${product.image ? 'rounded-3xl' : 'drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]'}`} />
          {product.image && (
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-color opacity-40" style={{ backgroundColor: color }} />
          )}
        </motion.button>
      </motion.div>
    </motion.li>
  );
}

export default function Playground({ data, products, themes, selectedId, onSelect, colorIdx, onColour, onPreview, onAdd }) {
  const reduce = useReducedMotion();
  const viewportRef = useRef(null);
  const x = useMotionValue(0);
  const [vw, setVw] = useState(1200);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const measure = () => setVw(viewportRef.current?.clientWidth ?? window.innerWidth);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Pad both ends so any card can sit in the centre.
  const pad = Math.max(0, vw / 2 - CARD_W / 2);
  const trackWidth = products.length * CARD_W + (products.length - 1) * GAP + pad * 2;
  const minX = Math.min(0, vw - trackWidth);
  const clamp = (v) => Math.min(0, Math.max(minX, v));

  const selectedIndex = Math.max(0, products.findIndex((p) => p.id === selectedId));
  const centreX = (i) => vw / 2 - CARD_W / 2 - pad - i * STEP;

  // Glide the selected garment into the centre whenever selection or layout changes.
  useEffect(() => {
    const controls = animate(x, clamp(centreX(selectedIndex)), { type: 'spring', stiffness: 170, damping: 26 });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, vw, minX]);

  // Desktop only: vertical wheel or trackpad gestures over the carousel move it horizontally.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (window.innerWidth < 1024) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const next = Math.min(0, Math.max(minX, x.get() - e.deltaY));
      if (next === x.get()) return;
      e.preventDefault();
      x.set(next);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [minX, x]);

  const step = (dir) => {
    const next = products[(selectedIndex + dir + products.length) % products.length];
    onSelect(next.id);
  };

  const selected = products[selectedIndex];
  const colourIndex = colorIdx[selected.id];
  const colour = selected.colors[colourIndex];
  const colourTheme = themes[colour.theme];

  const addTimer = useRef(null);

  useEffect(() => () => clearTimeout(addTimer.current), []);

  const handleAdd = () => {
    onAdd(selected, colour);
    setJustAdded(true);
    clearTimeout(addTimer.current);
    addTimer.current = setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <section id="playground" aria-labelledby="playground-heading" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em]">{data.eyebrow}</p>
        <h2 id="playground-heading" className="mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
          {data.heading}
        </h2>
        <p className="mt-4 max-w-xl">{data.hint}</p>
      </div>

      <div className="relative mt-10 h-[460px] md:h-[540px]">
        <div ref={viewportRef} className="relative h-full overflow-hidden">
          <motion.ul
            role="list"
            aria-label="Clothing collection"
            drag="x"
            dragConstraints={{ left: minX, right: 0 }}
            dragElastic={0.08}
            style={{ x, paddingLeft: pad, paddingRight: pad, gap: GAP }}
            className="flex h-full w-max touch-pan-y cursor-grab items-center active:cursor-grabbing"
          >
            {products.map((product, i) => (
              <GarmentCard
                key={product.id}
                product={product}
                index={i}
                isSelected={product.id === selected.id}
                color={themes[product.colors[colorIdx[product.id]].theme].accent}
                reduce={reduce}
                onSelect={onSelect}
              />
            ))}
          </motion.ul>
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous garment"
          className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-bg ring-1 ring-fg/20 transition-transform hover:scale-110"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next garment"
          className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-bg ring-1 ring-fg/20 transition-transform hover:scale-110"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-end">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest">{selected.category}</p>
          <h3 className="mt-2 font-display text-4xl uppercase md:text-5xl">{selected.name}</h3>
          <p className="mt-2 text-2xl font-semibold">{formatINR(selected.price)}</p>
          <p className="mt-4 max-w-md">{selected.description}</p>
        </motion.div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest">
            Colour: <span aria-live="polite">{colourTheme.name}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Colour options">
            {selected.colors.map((c, i) => (
              <Swatch
                key={c.theme}
                hex={themes[c.theme].accent}
                label={themes[c.theme].name}
                active={i === colourIndex}
                onSelect={() => onColour(selected, i)}
                onPreview={(hovering) => onPreview(hovering ? c.theme : null)}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {justAdded ? <Check className="h-5 w-5" aria-hidden="true" /> : <ShoppingBag className="h-5 w-5" aria-hidden="true" />}
            {justAdded ? 'Added to bag' : 'Add to bag'}
          </button>
        </div>
      </div>
    </section>
  );
}
