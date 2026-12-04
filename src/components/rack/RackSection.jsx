import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import RackScene from './RackScene.jsx';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function RackSection({ data, products, themes, onAdd }) {
  const rackProducts = data.ids.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 6);

  const [selectedId, setSelectedId] = useState(null);
  const [colourIdx, setColourIdx] = useState({});
  const [zoom, setZoom] = useState(1);
  const containerRef = useRef(null);

  const selected = rackProducts.find((p) => p.id === selectedId) ?? null;
  const indexOf = (p) => colourIdx[p.id] ?? 0;
  const colours = Object.fromEntries(
    rackProducts.map((p) => [p.id, themes[p.colors[indexOf(p)].theme].accent])
  );
  const selectedColour = selected ? selected.colors[indexOf(selected)] : null;
  const selectedTheme = selectedColour ? themes[selectedColour.theme] : null;

  const select = (id) => {
    setZoom(1);
    setSelectedId(id);
  };
  const close = () => {
    setZoom(1);
    setSelectedId(null);
  };

  // Escape returns the garment to the rack
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);

  // Scroll wheel and two-finger pinch zoom the selected garment
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (!selectedId) return;
      e.preventDefault();
      setZoom((z) => clamp(z - e.deltaY * 0.0015, 0.8, 2.4));
    };

    let lastDist = null;
    const distance = (touches) =>
      Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);

    const onTouchMove = (e) => {
      if (!selectedId || e.touches.length !== 2) return;
      e.preventDefault();
      const d = distance(e.touches);
      if (lastDist) {
        const ratio = d / lastDist;
        setZoom((z) => clamp(z * ratio, 0.8, 2.4));
      }
      lastDist = d;
    };
    const onTouchEnd = () => {
      lastDist = null;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [selectedId]);

  return (
    <section
      id="rack"
      aria-labelledby="rack-heading"
      className="relative px-6 py-24"
      style={{
        backgroundColor: selectedTheme ? selectedTheme.deco1 : 'var(--c-deco1)',
        transition: 'background-color 0.9s ease',
      }}
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em]">{data.eyebrow}</p>
        <h2 id="rack-heading" className="mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
          {data.heading}
        </h2>
        <p className="mt-4 max-w-xl">{data.hint}</p>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto mt-10 h-[70vh] min-h-[460px] max-w-6xl"
        style={{ touchAction: selected ? 'none' : 'pan-y' }}
      >
        <RackScene
          products={rackProducts}
          colours={colours}
          selectedId={selectedId}
          zoom={zoom}
          onSelect={select}
        />

        <AnimatePresence>
          {selected && (
            <motion.aside
              key={selected.id}
              aria-label={`${selected.name} details`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-4 left-4 right-4 rounded-3xl bg-bg/95 p-6 shadow-2xl backdrop-blur md:bottom-auto md:left-auto md:right-6 md:top-6 md:w-96"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest">{selected.category}</p>
                  <h3 className="font-display text-3xl uppercase leading-none">{selected.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label={data.back}
                  className="rounded-full p-2 ring-1 ring-fg/20"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 text-xl font-semibold">{formatINR(selected.price)}</p>
              <p className="mt-3 text-sm">{selected.description}</p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-widest">
                {data.colourLabel}: <span aria-live="polite">{selectedTheme.name}</span>
              </p>
              <div className="mt-2 flex gap-3" role="group" aria-label={data.colourLabel}>
                {selected.colors.map((c, i) => (
                  <button
                    key={c.theme}
                    type="button"
                    onClick={() => setColourIdx((prev) => ({ ...prev, [selected.id]: i }))}
                    aria-pressed={i === indexOf(selected)}
                    aria-label={themes[c.theme].name}
                    title={themes[c.theme].name}
                    className={`h-9 w-9 rounded-full ${
                      i === indexOf(selected) ? 'ring-2 ring-fg ring-offset-2 ring-offset-bg' : 'ring-1 ring-fg/20'
                    }`}
                    style={{ backgroundColor: themes[c.theme].accent }}
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAdd(selected, selectedColour)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  {data.addToBag}
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z - 0.2, 0.8, 2.4))}
                  aria-label={data.zoomOut}
                  className="rounded-full p-3 ring-1 ring-fg/20"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z + 0.2, 0.8, 2.4))}
                  aria-label={data.zoomIn}
                  className="rounded-full p-3 ring-1 ring-fg/20"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-xs opacity-70">{data.controlsHint}</p>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Keyboard and screen-reader alternative to clicking the 3D garments */}
      <ul className="mx-auto mt-8 flex max-w-6xl flex-wrap gap-3" aria-label="Garments on the rack">
        {rackProducts.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => select(p.id)}
              aria-pressed={p.id === selectedId}
              className={`rounded-full px-5 py-2 text-sm font-semibold ring-1 ring-fg/30 transition-colors ${
                p.id === selectedId ? 'bg-fg text-bg' : 'hover:bg-fg/10'
              }`}
            >
              {data.inspect} {p.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
